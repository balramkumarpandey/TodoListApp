from rest_framework.generics import CreateAPIView
from rest_framework.permissions import AllowAny

from .models import Myuser
from .serializers import MyuserSerializer

# Create your views here.

class Registeration(CreateAPIView):
    queryset = Myuser.objects.all()
    serializer_class = MyuserSerializer
    permission_classes = [AllowAny]
