from rest_framework import serializers
from django.contrib.auth import get_user_model, authenticate
from django.core.exceptions import ValidationError
from .models import Plan, Task, PlannerGroup, CalendarDate, CalendarDateItem, PackingListItem, PackingList, AppUser, BudgetItem

UserModel = get_user_model()

class UserRegisterSerializer(serializers.ModelSerializer):
	class Meta:
		model = UserModel
		fields = '__all__'
	def create(self, clean_data):
		user_obj = UserModel.objects.create_user(email=clean_data['email'], password=clean_data['password'])
		user_obj.username = clean_data['username']
		user_obj.save()
		return user_obj

class UserLoginSerializer(serializers.Serializer):
	email = serializers.EmailField()
	password = serializers.CharField()
	##
	def check_user(self, clean_data):
		user = authenticate(username=clean_data['email'], password=clean_data['password'])
		if not user:
			raise ValidationError('user not found')
		return user

class UserSerializer(serializers.ModelSerializer):
	class Meta:
		model = UserModel
		fields = ('email', 'username', 'picture_index', 'phone_number', 'full_name')



class PlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plan
        fields = ['id', 'name', 'owner', 'created_at', 'date_from', 'date_to', 'join_code', 'description']

class CustomPlanSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    date_from = serializers.DateField()
    date_to = serializers.DateField()

    def to_representation(self, instance):
        data = super().to_representation(instance)
        return data

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id', 'plan', 'description', 'completed']

class PlannerGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlannerGroup
        fields = ['id', 'planner', 'member']


class CalendarDateItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CalendarDateItem
        fields = ['id', 'title', 'description', 'time_from', 'time_to']

class CalendarDateSerializer(serializers.ModelSerializer):
    items = CalendarDateItemSerializer(source='calendardateitem_set', many=True)

    class Meta:
        model = CalendarDate
        fields = ['id','date', 'title', 'description', 'items']

class CalendarDateItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CalendarDateItem
        fields = ['id', 'calendar_date', 'title', 'description', 'time_from', 'time_to']


class UserDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = AppUser
        fields = ['user_id', 'email', 'username', 'picture_index']


class PackingListItemSerializer(serializers.ModelSerializer):
    packed_by = UserDetailSerializer()
    class Meta:
        model = PackingListItem
        fields = ['id', 'item', 'quantity', 'packed', 'packing_list', 'packed_by']

class PackingListItemPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackingListItem
        fields = ['id', 'item', 'quantity', 'packed', 'packing_list', 'packed_by']

class PackingListSerializer(serializers.ModelSerializer):
    items = PackingListItemSerializer(many=True)

    class Meta:
        model = PackingList
        fields = ['id', 'plan', 'owner', 'name', 'private', 'items']

class BudgetItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = BudgetItem
        fields = ['id', 'plan', 'owner', 'cost', 'name', 'description', 'split']



