from django.db import models
from django.contrib.auth.models import AbstractUser

from .managers import CustomManager

# Create your models here.
class Myuser(AbstractUser):
    email = models.EmailField(verbose_name='email address', unique=True, blank=False, null=False)
    date_of_birth = models.DateField()

    objects = CustomManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'first_name', 'last_name', 'date_of_birth',]

    def __str__(self):
        return self.get_full_name()