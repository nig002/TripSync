from django.contrib import admin
from .models import Plan, Task, PlannerGroup, CalendarDate, CalendarDateItem

admin.site.register(Plan)
admin.site.register(Task)
admin.site.register(PlannerGroup)
admin.site.register(CalendarDate)
admin.site.register(CalendarDateItem)
# Register your models here.
