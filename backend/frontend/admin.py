from django.contrib import admin
from .models import Plan, Task, PlannerGroup

admin.site.register(Plan)
admin.site.register(Task)
admin.site.register(PlannerGroup)
# Register your models here.
