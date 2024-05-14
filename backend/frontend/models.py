from django.db import models
from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.contrib.auth.management.commands import createsuperuser
from django.contrib.auth import get_user_model
from django.utils.timezone import now
from datetime import date
import random
import string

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
    full_name = models.CharField(max_length=50, blank=True)
    phone_number = models.CharField(max_length=15, blank=True)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)  # Add this line for is_staff
    picture_index = models.IntegerField(default=0)
    

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
    objects = AppUserManager()

    def __str__(self):
        return self.username
    
User = get_user_model()


def generate_join_code():
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=12))


#Holds the plans associated with a user
class Plan(models.Model):
    name = models.CharField(max_length=255)
    owner = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    date_from = models.DateField(default=now)
    date_to = models.DateField(default=now)
    join_code = models.CharField(max_length=12, default='', editable=False, unique=True)
    description = models.TextField(default='', blank=True)

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        while True:
            self.join_code = generate_join_code()
            if not Plan.objects.filter(join_code=self.join_code).exists():
                break
        super(Plan, self).save(*args, **kwargs)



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


class CalendarDate(models.Model):
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)
    date = models.DateField()
    title = models.CharField(max_length=255)
    description = models.TextField()

    def __str__(self):
        return self.title

class CalendarDateItem(models.Model):
    calendar_date = models.ForeignKey(CalendarDate, on_delete=models.CASCADE)
    title = models.CharField(max_length=255, default='No title')
    description = models.TextField()
    time_from = models.TimeField()
    time_to = models.TimeField()

    def __str__(self):
        return self.title
    

class PackingList(models.Model):
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)
    owner = models.ForeignKey(User, on_delete=models.CASCADE)
    private = models.BooleanField(default=True)
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name
    

class PackingListItem(models.Model):
    packing_list = models.ForeignKey(PackingList, on_delete=models.CASCADE)
    item = models.CharField(max_length=255)
    quantity = models.IntegerField(default=1)
    packed = models.BooleanField(default=False)
    packed_by = models.ForeignKey(User, on_delete=models.SET_DEFAULT, default=None) # not used at the moment, implement later

    def __str__(self):
        return self.item
    

class BudgetItem(models.Model):
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)
    owner = models.ForeignKey(User, on_delete=models.CASCADE)
    cost = models.IntegerField(default=0)
    name = models.CharField(max_length=255)
    description = models.TextField(default="", blank=True)
    split = models.BooleanField()

    def __str__(self):
        return self.name
    
class TripAddress(models.Model):
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    address = models.CharField(max_length=255)
    
    def __str__(self):
        return self.address