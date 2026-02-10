from django.db import models

from account.models import Myuser

# Create your models here.
class Todo(models.Model):
    author = models.ForeignKey(Myuser, on_delete=models.CASCADE, related_name='todos')
    task = models.CharField(max_length=100, blank=False, null=False)
    description = models.TextField(blank=True, null=True)
    reminder = models.DateTimeField()
    is_completed = models.BooleanField(default=False)

    def __str__(self):
        return self.task