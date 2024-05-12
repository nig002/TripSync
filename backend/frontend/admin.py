from django.contrib import admin
from .models import Plan, Task, PlannerGroup, CalendarDate, CalendarDateItem, PackingListItem, PackingList, BudgetItem

admin.site.register(Plan)
admin.site.register(Task)
admin.site.register(PlannerGroup)
admin.site.register(CalendarDate)
admin.site.register(CalendarDateItem)
admin.site.register(PackingListItem)
admin.site.register(PackingList)
admin.site.register(BudgetItem)
# Register your models here.
