from django.contrib import admin
from .models import Plan, Task, PlannerGroup, AppUser, PackingList, PackingListItem, ItemPackedByPerson

admin.site.register(Plan)
admin.site.register(Task)
admin.site.register(PlannerGroup)
admin.site.register(AppUser)
admin.site.register(PackingList)
admin.site.register(PackingListItem)
admin.site.register(ItemPackedByPerson)

# Register your models here.
