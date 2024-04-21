from rest_framework import serializers
from django.contrib.auth import get_user_model, authenticate
from django.core.exceptions import ValidationError
from .models import Plan, Task, PlannerGroup, AppUser, PackingList

UserModel = get_user_model()

# serializers.py
from rest_framework import serializers
from django.contrib.auth import get_user_model

from .models import PackingList, PackingListItem

class PackingListItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackingListItem
        fields = ['id', 'name', 'quantity']

class PackingListSerializer(serializers.ModelSerializer):
    items = PackingListItemSerializer(many=True, read_only=True)

    class Meta:
        model = PackingList
        fields = ['id', 'title', 'items']

User = get_user_model()

# Used to serialize the user object
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserModel
        fields = ['id', 'username']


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
		fields = ('email', 'username')



class PlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plan
        fields = ['id', 'name', 'owner', 'created_at']

class CustomPlanSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()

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



