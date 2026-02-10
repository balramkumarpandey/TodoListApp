from rest_framework import serializers

from .models import Todo

class TodoSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)
    class Meta:
        model= Todo
        fields= ['id', 'author', 'task', 'description', 'reminder', 'is_completed']
        read_only_fields = ['author']
