from django.contrib import admin
from .models import Plan, Task, PlannerGroup, CalendarDate, CalendarDateItem, PackingListItem, PackingList

admin.site.register(Plan)
admin.site.register(Task)
admin.site.register(PlannerGroup)
admin.site.register(CalendarDate)
admin.site.register(CalendarDateItem)
admin.site.register(PackingListItem)
admin.site.register(PackingList)
# Register your models here.
