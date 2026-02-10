from django.urls import path, include
from rest_framework.routers import DefaultRouter

from account.views import Registeration
from api.views import TodoListCreate

router = DefaultRouter()
router.register('', TodoListCreate, basename='Todos')

urlpatterns = [
    path('register/', Registeration.as_view(), name='sign-up'),
    path('todo/', include(router.urls))
]