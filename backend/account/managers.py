from django.contrib.auth.models import BaseUserManager

class CustomManager(BaseUserManager):
    def create_user(self, username, email, password=None, **extra_fields):
        if not email:
            raise ValueError('User must have email address')
        
        user = self.model(
            username= username,
            email= self.normalize_email(email),
            **extra_fields
        )
        user.set_password(password)
        user.save(using = self._db)
        return user


    def create_superuser(self, username, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError('superuser must have is_staff=true')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('superuser must have is_superuser=true')
        
        return self.create_user(
            email=email,
            password=password,
            username=username,
            **extra_fields
        )
