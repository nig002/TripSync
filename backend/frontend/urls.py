from django.urls import path
from . import views
from .views import front

app_name = 'frontend'

urlpatterns = [
    # Pages
    path('', front, name='front'),
    path('planner/', front, name='front-planner'),
    path('signup/', front, name='front-signup'),
    path('create/', front, name='front-create'),
    path('create/plan/', front, name='front-create-plan'),
    path('profile/', front, name='front-profile'),
    path('about/', front, name='front-about'),
    path('contact/', front, name='front-contact'),
    path('calendar/', front, name='front-calendar'),
    
    # Auth API
    path('register/', views.UserRegister.as_view(), name='register'),
	path('login/', views.UserLogin.as_view(), name='login'),
	path('logout/', views.UserLogout.as_view(), name='logout'),
	path('user/', views.UserView.as_view(), name='user'),
 
    # Planner API
    path('plan/', views.PlanCreateView.as_view(), name='plan-create'),
    path('task/', views.TaskCreateView.as_view(), name='task-create'),
    path('group/', views.PlannerGroupCreateView.as_view(), name='planner-group'),
    path('user-plans/', views.UserPlansListView.as_view(), name='user-plans-list'),
    path('list/', views.TaskListView.as_view(), name='task-list'),
    path('plans/', views.PlanListView.as_view(), name='plan-list'),
    path('delete/<int:plan_id>/<int:task_id>/', views.TaskDeleteView.as_view(), name='task-delete'),
    path('delete/<int:plan_id>/', views.TaskDeleteView.as_view(), name='plan-delete'),
    path('api-calendar-items/<int:plan_id>/', views.CalendarDateListView.as_view(), name='calendar-date-list'),
    path('add-calendar-item/', views.CalendarItemCreateView.as_view(), name='calendar-item-create'),
    path('edit-calendar-item/<int:event_id>/', views.CalendarItemUpdateView.as_view(), name='calendar-item-update'),
    path('delete-calendar-item/<int:event_id>/', views.CalendarItemDeleteView.as_view(), name='calendar-item-delete'),
    path('reset-calendar/<int:plan_id>/', views.resetCalendarButtonView.as_view(), name='reset-calendar'),
    path('reset-packing-list/<int:plan_id>/', views.resetPackingListButtonView.as_view(), name='reset-packing-list'),
    path('plan/<int:plan_id>/', views.PlanDetailView.as_view(), name='plan-detail'), # get a spesiffic plan by id
    path('packing-lists/<int:plan_id>/', views.PackingListByPlanView.as_view(), name='packing-lists-by-plan'),
    path('add-packing-list-item/', views.PackingListItemCreateView.as_view(), name='add-packing-list-item'),
    path('edit-packing-list-item/<int:item_id>/', views.PackingListItemUpdateView.as_view(), name='edit-packing-list-item'),
    path('delete-packing-list-item/<int:item_id>/', views.PackingListItemDeleteView.as_view(), name='delete-packing-list-item'),
    path('user/<int:user_id>/', views.UserDetailView.as_view(), name='user-detail'),
    path('add-expense/', views.ExpenseCreateView.as_view(), name='add-expense'),
    path('expenses/<int:plan_id>/', views.ExpenseListView.as_view(), name='expenses-list'),
    path('edit-expense/<int:expense_id>/', views.ExpenseUpdateView.as_view(), name='edit-expense'),

        #   const response = await axios.delete(
        # `/delete-expense/${curr_expense.id}/
    path('delete-expense/<int:expense_id>/', views.ExpenseDeleteView.as_view(), name='delete-expense'),

#       const getUsernameById = async (id: number) => {
#     try {
#       const response = await axios.get(`/user/${id}/`);
#       return response.data;
#     } catch (error) {
#       console.error('Error fetching user data:', error);
#       throw error;
#     }
#   }


    

]