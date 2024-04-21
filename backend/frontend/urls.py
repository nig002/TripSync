from django.urls import path
from . import views
from .views import front

app_name = 'frontend'

urlpatterns = [
    path('', front, name='front'),
    path('content/', front, name='front-content'),
    path('planner/', front, name='front-planner'),
    path('plan-viewer/', front, name='front-plan-viewer'),
    path('signup/', front, name='front-signup'),
    path('create/', front, name='front-create'),
    path('register/', views.UserRegister.as_view(), name='register'),
	path('login/', views.UserLogin.as_view(), name='login'),
	path('logout/', views.UserLogout.as_view(), name='logout'),
	path('user/', views.UserView.as_view(), name='user'),
    path('plan/', views.PlanCreateView.as_view(), name='plan-create'),
    path('task/', views.TaskCreateView.as_view(), name='task-create'),
    path('group/', views.PlannerGroupCreateView.as_view(), name='planner-group'), 
    path('user-plans/', views.UserPlansListView.as_view(), name='user-plans-list'),
    path('list/', views.TaskListView.as_view(), name='task-list'),
    path('plans/', views.PlanListView.as_view(), name='plan-list'),
    path('delete/<int:plan_id>/<int:task_id>/', views.TaskDeleteView.as_view(), name='task-delete'),
    path('delete/<int:plan_id>/', views.TaskDeleteView.as_view(), name='plan-delete'),
    path('plans/<int:plan_id>/members/', views.PlanMembersView.as_view(), name='plan-members'),
    # path('plans/<int:plan_id>/tasks', views.TaskList2View.as_view(), name='task-list'),
    path('api/packingLists/<int:plan_id>/', views.GetPackingListsByPlan.as_view(), name='packing-lists-by-plan'),
    path('api/packingLists/<int:packing_list_id>/items/', views.get_packing_list_items.as_view(), name='packing-list-items'),





    
    
]
