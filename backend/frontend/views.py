from django.shortcuts import render
from django.contrib.auth import get_user_model, login, logout
from django.shortcuts import get_object_or_404
from rest_framework.authentication import SessionAuthentication
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import UserRegisterSerializer, UserLoginSerializer, UserSerializer
from rest_framework import permissions, status, generics
from rest_framework.generics import RetrieveAPIView
from .validations  import custom_validation, validate_email, validate_password
from .models import Plan, Task, PlannerGroup, PackingList
from .serializers import PlanSerializer, TaskSerializer, PlannerGroupSerializer, CustomPlanSerializer, PackingListSerializer
from rest_framework.permissions import IsAuthenticated
from django.views.decorators.http import require_http_methods
from django.http import JsonResponse
from .models import PackingListItem
from .serializers import PackingListItemSerializer

# Create your views here.
def front (request, *args, **kwargs):
    return render(request, 'new.html')


class PlanMembersView(APIView):
    def get(self, request, plan_id):
        members = PlannerGroup.objects.filter(planner_id=plan_id).select_related('member')
        if not members.exists():
            return Response({'error': 'No members found for this plan'}, status=404)
        serializer = UserSerializer([member.member for member in members], many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

# class TaskList2View(APIView):
#     def get(self, request, plan_id):
#         tasks = Task.objects.filter(plan_id=plan_id)
#         serializer = TaskSerializer(tasks, many=True)
#         return Response(serializer.data, status=status.HTTP_200_OK)

class UserRegister(APIView):
	permission_classes = (permissions.AllowAny,)
	def post(self, request):
		clean_data = custom_validation(request.data)
		serializer = UserRegisterSerializer(data=clean_data)
		if serializer.is_valid(raise_exception=True):
			user = serializer.create(clean_data)
			if user:
				return Response(serializer.data, status=status.HTTP_201_CREATED)
		return Response(status=status.HTTP_400_BAD_REQUEST)


class UserLogin(APIView):
	permission_classes = (permissions.AllowAny,)
	authentication_classes = (SessionAuthentication,)
	##
	def post(self, request):
		data = request.data
		assert validate_email(data)
		assert validate_password(data)
		serializer = UserLoginSerializer(data=data)
		if serializer.is_valid(raise_exception=True):
			user = serializer.check_user(data)
			login(request, user)
			return Response(serializer.data, status=status.HTTP_200_OK)


class UserLogout(APIView):
	permission_classes = (permissions.AllowAny,)
	authentication_classes = ()
	def post(self, request):
		logout(request)
		return Response(status=status.HTTP_200_OK)


class UserView(APIView):
    permission_classes = (permissions.IsAuthenticated,)
    authentication_classes = (SessionAuthentication,)
    
    def get(self, request):
        user = request.user
        user_data = {
            'user_id': user.user_id,
            'email': user.email,
            'username': user.username,
            'is_superuser': user.is_superuser,
            'is_staff': user.is_staff
        }
        return Response({'user': user_data}, status=status.HTTP_200_OK)
	
#creates a plan and adds the owner to the group
class PlanCreateView(generics.CreateAPIView):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer

    def perform_create(self, serializer):
        # Add owner to the planner group
        plan = serializer.save(owner=self.request.user)
        PlannerGroup.objects.create(planner=plan, member=self.request.user)

# adds task to a plan
class TaskCreateView(generics.CreateAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer


# Site for adding users to a plans group
class PlannerGroupCreateView(generics.CreateAPIView):
    queryset = PlannerGroup.objects.all()
    serializer_class = PlannerGroupSerializer

class UserPlansListView(generics.ListAPIView):
    serializer_class = PlanSerializer
    

    def get_queryset(self):
        # Retrieve plans associated with the current user's planner groups
        user_email = self.request.user.email
        return Plan.objects.filter(plannergroup__member__email=user_email)
	
class TaskListView(generics.ListAPIView):
    serializer_class = TaskSerializer

    def get_queryset(self):
        plan_id = self.request.query_params.get('plan_id')
        if plan_id:
            return Task.objects.filter(plan_id=plan_id)
        else:
            return Task.objects.all()



class GetPackingListsByPlan(APIView):
    def get(self, request, plan_id):
        packing_lists = PackingList.objects.filter(plan_id=plan_id)
        serializer = PackingListSerializer(packing_lists, many=True)
        return Response(serializer.data)

class get_packing_list_items(APIView):
    def get(self, request, packing_list_id):
        try:
            items = PackingListItem.objects.filter(packing_list_id=packing_list_id)
            serializer = PackingListItemSerializer(items, many=True)
            return Response(serializer.data)
        except PackingList.DoesNotExist:
            return Response({"error": "Packing List not found"}, status=status.HTTP_404_NOT_FOUND)






class PlanListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_email = request.user.email
        user_plans = Plan.objects.filter(plannergroup__member__email=user_email)
        serializer = CustomPlanSerializer(user_plans, many=True)
        return Response(serializer.data)
    
class TaskDeleteView(generics.DestroyAPIView):
    serializer_class = TaskSerializer  # Assuming you're deleting tasks
    queryset = Task.objects.all()  # By default, queryset is for tasks

    def get_object(self):
        plan_id = self.kwargs.get('plan_id')
        task_id = self.kwargs.get('task_id')
        
        # Check if task_id is provided. If not, delete the plan itself
        if task_id:
            # If task_id is provided, delete the task within the specified plan
            queryset = self.get_queryset().filter(plan_id=plan_id)
            obj = get_object_or_404(queryset, pk=task_id)
        else:
            # If task_id is not provided, delete the entire plan
            obj = get_object_or_404(Plan, pk=plan_id)

        return obj