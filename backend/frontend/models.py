from django.db import models
from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.contrib.auth.management.commands import createsuperuser
from django.contrib.auth import get_user_model

class AppUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('An email is required.')
        if not password:
            raise ValueError('A password is required.')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save()
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('An email is required.')
        if not password:
            raise ValueError('A password is required.')
        user = self.create_user(email, password=password, **extra_fields)
        user.is_superuser = True #admin rights
        user.is_staff = True  
        user.save()
        return user


class AppUser(AbstractBaseUser, PermissionsMixin):
    user_id = models.AutoField(primary_key=True)
    email = models.EmailField(max_length=50, unique=True)
    username = models.CharField(max_length=50)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)  # Add this line for is_staff
    

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
    objects = AppUserManager()

    def __str__(self):
        return self.username
    
User = get_user_model()


#Holds the plans associated with a user
class Plan(models.Model):
    name = models.CharField(max_length=255)
    owner = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    plan_image = models.ImageField(upload_to='plan_images/', blank=True, null=True)

    def __str__(self):
        return self.name
    

# A packing list
class PackingList(models.Model):
    title = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    plan_id = models.ForeignKey(Plan, on_delete=models.CASCADE)

    def __str__(self):
        return self.title
# An item in a packing list
class PackingListItem(models.Model):
    packing_list = models.ForeignKey(PackingList, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.quantity} x {self.name} in {self.packing_list.title}"

# Who is assinged to pack an item
class ItemPackedByPerson(models.Model):
    item = models.ForeignKey(PackingListItem, on_delete=models.CASCADE, related_name='assignments')
    packer = models.ForeignKey(AppUser, on_delete=models.CASCADE)
    quantity_assigned = models.IntegerField(default=1)
    quantity_packed = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.packer.username} packs {self.quantity_assigned} x {self.item.name}"
    


#Holds the actual task within the plans, this table currently holds each task for every table but separates them on the plan name.
#Can consider changing to a table per plan?  Better with one table for all as it reduces storage needed.
class Task(models.Model):
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)
    description = models.CharField(max_length=255)
    completed = models.BooleanField(default=False)

    def __str__(self):
        return self.description
    
class PlannerGroup(models.Model):
    planner = models.ForeignKey(Plan, on_delete=models.CASCADE)
    member = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return f'{self.member.email} - Planner ID: {self.planner.id}'


