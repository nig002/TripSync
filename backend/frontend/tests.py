from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient, force_authenticate
from rest_framework import status
from django.contrib.auth import get_user_model
# from datetime import date
from frontend.models import Plan, PackingList, PackingListItem, User, Task, PlannerGroup, CalendarDate, CalendarDateItem, BudgetItem



User = get_user_model()



class TestPlanModel(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')

    def test_save(self):
        plan = Plan(name='Test Plan', owner=self.user)
        plan.save()

        self.assertIsNotNone(plan.join_code)
        self.assertEqual(Plan.objects.filter(join_code=plan.join_code).count(), 1)


class TestTaskModel(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)

    def test_task_creation(self):
        task = Task.objects.create(plan=self.plan, description='Test Task')
        self.assertEqual(Task.objects.count(), 1)
        self.assertEqual(task.description, 'Test Task')

class TestPlannerGroupModel(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)

    def test_planner_group_creation(self):
        planner_group = PlannerGroup.objects.create(planner=self.plan, member=self.user)
        self.assertEqual(PlannerGroup.objects.count(), 1)
        self.assertEqual(planner_group.member, self.user)

class CalendarDateModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)

    def test_calendar_date_creation(self):
        calendar_date = CalendarDate.objects.create(plan=self.plan, date='2024-05-16', title='Test Event', description='Test Description')
        self.assertEqual(CalendarDate.objects.count(), 1)
        self.assertEqual(calendar_date.title, 'Test Event')

class CalendarDateItemModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)
        self.calendar_date = CalendarDate.objects.create(plan=self.plan, date='2024-05-16', title='Test Event', description='Test Description')

    def test_calendar_date_item_creation(self):
        calendar_date_item = CalendarDateItem.objects.create(calendar_date=self.calendar_date, title='Test Item', description='Test Description', time_from='10:00', time_to='12:00')
        self.assertEqual(CalendarDateItem.objects.count(), 1)
        self.assertEqual(calendar_date_item.title, 'Test Item')
class TestPackingListModel(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)

    def test_packing_list_creation(self):
        packing_list = PackingList.objects.create(plan=self.plan, owner=self.user, private=False, name='Test Packing List')
        self.assertEqual(PackingList.objects.count(), 1)
        self.assertEqual(packing_list.name, 'Test Packing List')

class TestUserViews(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.client.force_authenticate(user=self.user)

    def test_user_register_view(self):
        url = reverse('frontend:register')
        data = {'email': 'newuser@example.com', 'username': 'newuser', 'password': 'newpassword'}
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_user_login_view(self):
        url = reverse('frontend:login')
        data = {'email': 'test@example.com', 'password': 'password'}
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_user_logout_view(self):
        url = reverse('frontend:logout')
        response = self.client.post(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_user_view(self):
        url = reverse('frontend:user')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_plan_create_view(self):
        url = reverse('frontend:plan-create')
        data = {
            'name': 'Test Plan',
            'owner': 1,                 # owner ID is 1
            'date_from': '2024-05-16',  # Specific date value
            'date_to': '2024-05-23',    # Specific date value
        }
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    # def test_task_create_view(self):
    #     url = reverse('frontend:task-create')
    #     data = {'description': 'Test Task', 'completed': False}
    #     response = self.client.post(url, data)
    #     self.assertEqual(response.status_code, status.HTTP_201_CREATED)

class TestPlannerGroupView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name="Test Plan", owner=self.user, date_from="2024-05-16", date_to="2024-05-23")
        self.client.force_authenticate(user=self.user)

    def test_planner_group_create_view(self):
        url = reverse('frontend:planner-group')
        data = {
            'planner': self.plan.id,
            'member': self.user.user_id,  
        }

    def test_planner_group_add_view(self):
        
        planner_group = PlannerGroup.objects.create(planner=self.plan, member=self.user)

        url = reverse('frontend:planner-group')
        data = {
            'planner': self.plan.id,
            'member': self.user.user_id,  
        }
            
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        

class TestPlanView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.client.force_authenticate(user=self.user)

    def test_plan_create_view(self):
        url = reverse('frontend:plan-create')
        data = {
            'name': 'Test Plan',
            'owner': self.user.user_id,  
            'date_from': '2024-05-16',
            'date_to': '2024-05-23',
        }
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_plan_list_view(self):
        url = reverse('frontend:plan-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)  
class TestTaskListView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name="Test Plan", owner=self.user, date_from="2024-05-16", date_to="2024-05-23")
        self.client.force_authenticate(user=self.user)

    def test_task_list_view(self):
        url = reverse('frontend:task-list')
        response = self.client.get(url, {'plan_id': self.plan.id})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
class TestCalendarDateView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.client.force_authenticate(user=self.user)
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)


    def test_calendar_dates_get(self):
        url = reverse('frontend:calendar-date-list', kwargs={'plan_id': self.plan.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
    
class TestCalendarDateItemView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.client.force_authenticate(user=self.user)
        self.plan = Plan.objects.create(name='Test Plan', owner=self.user)
        self.calendar_date = CalendarDate.objects.create(plan=self.plan, date='2024-05-16', title='Test Event', description='Test Description')

    def test_calendar_date_item_create(self):
        url = reverse('frontend:calendar-item-create')
        data = {
            'calendar_date': self.calendar_date.id,
            'title': 'Test Item',
            'description': 'Test Description',
            'time_from': '10:00',
            'time_to': '12:00',
        }
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    

        
class TestPackingListView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username='test_user', email='test@example.com', password='testpassword')
        self.client.force_authenticate(user=self.user)

        # Create a test plan associated with the user
        self.plan = Plan.objects.create(name="Test Plan", owner=self.user, date_from="2024-05-16", date_to="2024-05-23")
        # Create a test packing list associated with the plan
        self.packing_list = PackingList.objects.create(plan=self.plan, owner=self.user, private=False, name="Test Packing List")
        # Create a test packing list item associated with the packing list
        self.packing_list_item = PackingListItem.objects.create(packing_list=self.packing_list, item="Test Item", quantity=1, packed_by=self.user)

    def test_packing_list_get(self):
        url = reverse('frontend:packing-lists-by-plan', kwargs={'plan_id': self.plan.id})
        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
    def test_packing_list_create(self):
        url = reverse('frontend:add-packing-list-item')
        data = {
            'packing_list': self.packing_list.id,
            'item': 'Test Item',
            'quantity': 1,
            'packed_by': self.user.user_id,
        }
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    
    
    def test_packing_list_edit(self):
        url = reverse('frontend:edit-packing-list-item', kwargs={'item_id': self.packing_list_item.id})
        data = {
            'packing_list': self.packing_list.id,
            'item': 'Test Item',
            'quantity': 1,
            'packed_by': self.user.user_id,
        }
        response = self.client.put(url, data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
    

class TestExpenseView(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email='test@example.com', username='testuser', password='password')
        self.plan = Plan.objects.create(name="Test Plan", owner=self.user, date_from="2024-05-16", date_to="2024-05-23")
        self.client.force_authenticate(user=self.user)
        
    def test_expense_get(self):
        url = reverse('frontend:expenses-list', kwargs={'plan_id': self.plan.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
    def test_expense_create(self):
        url = reverse('frontend:add-expense')
        data = {
            'plan': self.plan.id,
            'name': 'Test Expense',
            'cost': 100,
            'split': False,
            'owner': self.user.user_id,  
        }
        response = self.client.post(url, data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
    def test_expense_edit(self):
    
        expense = BudgetItem.objects.create(plan=self.plan, name='Test Expense', cost=100, split=False, owner=self.user)

        
        url = reverse('frontend:edit-expense', kwargs={'expense_id': expense.id})
        updated_data = {
            'plan': self.plan.id,
            'name': 'Updated Expense Name',
            'cost': 150,
            'split': True,
            'owner': self.user.user_id,  
        }
        response = self.client.put(url, updated_data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)


       

    
