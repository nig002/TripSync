from django.urls import path
from . import views
from .views import front

app_name = 'frontend'

urlpatterns = [
    path('', front, name='front'),
    path('content/', front, name='front-content'),
]
