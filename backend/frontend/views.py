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
from .models import Plan, Task, PlannerGroup, CalendarDate, CalendarDateItem, CalendarDate, PackingList, PackingListItem, AppUser, BudgetItem
# from .serializers import PlanSerializer, TaskSerializer, PlannerGroupSerializer, CustomPlanSerializer, CalendarDateSerializer, CalendarDateItemSerializer, PackingListSerializer, PackingListItemSerializer, PackingListItemSerializer, UserDetailSerializer, PackingListItemPostSerializer, BudgetItemSerializer
from .serializers import *
from rest_framework.permissions import IsAuthenticated
from datetime import date, timedelta


# Create your views here.
def front (request, *args, **kwargs):
    return render(request, 'new.html')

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
            'is_staff': user.is_staff,
            'picture_index': user.picture_index,
            'phone_number': user.phone_number,
            'full_name': user.full_name,
        }
        return Response({'user': user_data}, status=status.HTTP_200_OK)
    
    def put(self, request, user_id=None):
        user = request.user
        data = request.data
        serializer = UserSerializer(user, data=data, partial=True)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)
	
#creates a plan and adds the owner to the group
class PlanCreateView(generics.CreateAPIView):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer

    def perform_create(self, serializer):
        print("CREATED PLAN")
        # Add owner to the planner group
        plan = serializer.save(owner=self.request.user)
        PlannerGroup.objects.create(planner=plan, member=self.request.user)
        print("date for denne planen er: ", plan.date_from)
        self.addCalendarDates(plan.date_from, plan.date_to, plan)
        self.addPackingLists(plan)
    
    def addCalendarDates(self, date_from, date_to, plan):
        print("Adding dates")
        delta = date_to - date_from
        for i in range(delta.days + 1):
            current_date = date_from + timedelta(days=i)
            CalendarDate.objects.create(plan=plan, date=current_date, title="Title")

    def addPackingLists(self, plan):
        print("Adding packing list on plan create")
        #Create a shared packing list
        PackingList.objects.create(plan=plan, name="Shared", private=False, owner=plan.owner)

        # for each member in the planner group, create a private packing list
        members = PlannerGroup.objects.filter(planner=plan)
        for member in members:
            print("Adding private packing list for: ", member.member)
            PackingList.objects.create(plan=plan, name="Private", private=True, owner=member.member)
        
        


class resetPackingListButtonView(APIView):
    def post(self, request, plan_id):
        # Retrieve the plan based on the plan_id passed in the URL
        plan = get_object_or_404(Plan, pk=plan_id)

        # Delete existing packing lists for the plan
        PackingList.objects.filter(plan=plan).delete()

        # Call the function to add packing lists
        self.addPackingLists(plan)

        # Return a success response
        return Response({"message": "Packing lists updated successfully"}, status=status.HTTP_200_OK)

    def addPackingLists(self, plan):
        #Create a shared packing list
        PackingList.objects.create(plan=plan, name="Shared", private=False, owner=plan.owner)

        # for each member in the planner group, create a private packing list
        members = PlannerGroup.objects.filter(planner=plan)
        for member in members:
            print("Adding private packing list for: ", member.member)
            PackingList.objects.create(plan=plan, name="Private", private=True, owner=member.member)



class resetCalendarButtonView(APIView):
    def post(self, request, plan_id):
        # Retrieve the plan based on the plan_id passed in the URL
        plan = get_object_or_404(Plan, pk=plan_id)

        # Delete existing calendar dates for the plan
        CalendarDate.objects.filter(plan=plan).delete()

        # Call the function to add calendar dates
        self.addCalendarDates(plan.date_from, plan.date_to, plan)

        # Return a success response
        return Response({"message": "Calendar updated successfully"}, status=status.HTTP_200_OK)

    def addCalendarDates(self, date_from, date_to, plan):
        print("Adding dates")
        delta = date_to - date_from
        for i in range(delta.days + 1):
            current_date = date_from + timedelta(days=i)
            CalendarDate.objects.create(plan=plan, date=current_date, title="Title")
    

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
    

class CalendarDateListView(generics.ListAPIView):
    serializer_class = CalendarDateSerializer

    def get_queryset(self):
        
        """
        This view should return a list of all CalendarDates
        for the plan as determined by the plan_id passed in the URL
        """
        plan_id = self.kwargs.get('plan_id')
        objects_list = CalendarDate.objects.filter(plan__id=plan_id)
        for i in range(len(objects_list)):
            objects_list[i].items = CalendarDateItem.objects.filter(calendar_date=objects_list[i].id)
        return objects_list


class CalendarItemCreateView(generics.CreateAPIView):
    queryset = CalendarDateItem.objects.all()
    serializer_class = CalendarDateItemSerializer


class CalendarItemUpdateView(generics.UpdateAPIView):
    queryset = CalendarDateItem.objects.all()
    serializer_class = CalendarDateItemSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'event_id'
    

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

class CalendarItemDeleteView(generics.DestroyAPIView):
    queryset = CalendarDateItem.objects.all()
    serializer_class = CalendarDateItemSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'event_id'

class PlanDetailView(generics.RetrieveAPIView):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer
    # permission_classes = [IsAuthenticated]  # Ensure the user is authenticated
    lookup_field = 'pk'  # This can be set to any unique field on the model
    lookup_url_kwarg = 'plan_id'



from django.http import Http404

class PackingListByPlanView(generics.ListAPIView):
    serializer_class = PackingListSerializer

    def get_queryset(self):
        user = self.request.user
        plan_id = self.kwargs.get('plan_id')
        objects_list = PackingList.objects.filter(plan__id=plan_id)

        # Updated queryset processing
        filtered_list = []
        for packing_list in objects_list:
            if not packing_list.private:
                # If the packing list is not private, add it to the final list
                filtered_list.append(packing_list)
            elif packing_list.owner == user:
                # If the packing list is private, ensure the user is the owner
                filtered_list.append(packing_list)
        
        # Populate items for each packing list in the filtered list
        for packing_list in filtered_list:
            packing_list.items = PackingListItem.objects.filter(packing_list=packing_list)
            for item in packing_list.items:
                item.packed_by = AppUser.objects.get(user_id=item.packed_by_id)

        return filtered_list

    def handle_exception(self, exc):
        # Handle any potential exceptions like user not being owner of a private list
        if isinstance(exc, Http404):
            return Response({"detail": "Not found or no access"}, status=status.HTTP_404_NOT_FOUND)
        return super().handle_exception(exc)


class PackingListItemCreateView(generics.CreateAPIView):
    queryset = PackingListItem.objects.all()
    serializer_class = PackingListItemPostSerializer

    def post(self, request, *args, **kwargs):
        print(request.data)
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            self.perform_create(serializer)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            print(serializer.errors)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class PackingListItemUpdateView(generics.UpdateAPIView):
    queryset = PackingListItem.objects.all()
    serializer_class = PackingListItemPostSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'item_id'

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)
    

class PackingListItemDeleteView(generics.DestroyAPIView):
    queryset = PackingListItem.objects.all()
    serializer_class = PackingListItemSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'item_id'

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    


class UserDetailView(generics.RetrieveAPIView):
    queryset = get_user_model().objects.all()
    serializer_class = UserDetailSerializer
    lookup_field = 'user_id'
    lookup_url_kwarg = 'user_id'



class ExpenseCreateView(generics.CreateAPIView):
    queryset = BudgetItem.objects.all()
    serializer_class = BudgetItemSerializer

    def post(self, request, *args, **kwargs):
        print(request.data)
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            self.perform_create(serializer)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            print(serializer.errors)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class ExpenseListView(generics.ListAPIView):
    serializer_class = BudgetItemSerializer

    def get_queryset(self):
        user = self.request.user
        plan_id = self.kwargs.get('plan_id')
        expenses = BudgetItem.objects.filter(plan_id=plan_id)
        filtered_list = []
        for expense in expenses:
            if expense.split:
                filtered_list.append(expense)
            else:
                if expense.owner == user:
                    filtered_list.append(expense)
        return filtered_list
    

# ExpenseUpdateView
class ExpenseUpdateView(generics.UpdateAPIView):
    queryset = BudgetItem.objects.all()
    serializer_class = BudgetItemSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'expense_id'

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)
    

class ExpenseDeleteView(generics.DestroyAPIView):
    queryset = BudgetItem.objects.all()
    serializer_class = BudgetItemSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'expense_id'

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    


    # path('join-trip/<str:join_code>/', views.JoinTripView.as_view(), name='join-trip'),
class JoinTripView(APIView):
    
    def post(self, request, join_code):
        user = request.user.user_id
        print("\nJOINING TRIP\n")
        print(join_code)
        print("user: ", user)

        if not join_code:
            return Response({"message": "Join code is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        plan = Plan.objects.filter(join_code=join_code).first()
        if not plan:
            return Response({"message": "Invalid join code"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Check if the user is already part of the planner group
        user = request.user
        if PlannerGroup.objects.filter(planner=plan, member=user).exists():
            return Response({"message": "User is already part of the planner group"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Add the user to the planner group
        PlannerGroup.objects.create(planner=plan, member=user)
        self.fixPacklistDatabase(plan, user)
        return Response({"message": "User added to the planner group"}, status=status.HTTP_200_OK)
    
    def get(self, request):
        return Response({"message": "GET request not supported"}, status=status.HTTP_400_BAD_REQUEST)
    
    def put(self, request):
        return Response({"message": "PUT request not supported"}, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request):
        return Response({"message": "DELETE request not supported"}, status=status.HTTP_400_BAD_REQUEST)
    
    def fixPacklistDatabase(self, plan, user):
        print("Fixing packing list database")
        PackingList.objects.create(plan=plan, name="Private", private=True, owner=user)



class PlanUpdateDetailsView(generics.UpdateAPIView):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer
    lookup_field = 'id'
    lookup_url_kwarg = 'plan_id'
    
    def patch(self, request, *args, **kwargs):
        return self.partial_update(request, *args, **kwargs)
    

class MemberInfoByPlanID(APIView):
    def get(self, request, plan_id):
        plannergroupItems = PlannerGroup.objects.filter(planner_id=plan_id)
        placeholder_phone = "121 21 212"
        placeholder_username = "Username placeholder"
        member_list = []
        for record in plannergroupItems:
            member_list.append({
                "username": record.member.username,
                "phone": placeholder_phone,
                "image_path": record.member.picture_index,
                "full_name": record.member.full_name,
            })
            
        return Response({"members": member_list}, status=status.HTTP_200_OK)
    


