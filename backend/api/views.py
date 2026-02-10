from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated

from .models import Todo
from .serializers import TodoSerializer
# Create your views here.

class TodoListCreate(ModelViewSet):
    queryset = Todo.objects.all()
    serializer_class = TodoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated:
            return Todo.objects.filter(author=user).order_by('-reminder')
        return Todo.objects.none()
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
