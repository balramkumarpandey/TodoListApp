from rest_framework import serializers

from .models import Myuser

class MyuserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)
    class Meta:
        model = Myuser
        fields = ['username', 'email', 'password', 'confirm_password', 'first_name', 'last_name', 'date_of_birth', 'is_active']
        read_only_fields = ['is_active',]
    
    def validate(self, data):
        password = data.get('password')
        confirm_password = data.get('confirm_password')
        if password != confirm_password:
            raise serializers.ValidationError({
                'none_field_errors': ['Password and Confirm Password should match.']
            })
        return data
    
    def validate_password(self, value):
        if len(value)< 6:
            raise serializers.ValidationError('Password must be 6 character long')
        return value

    def create(self, validated_data):
        validated_data.pop('confirm_password')
        user = Myuser.objects.create_user(**validated_data)
        return user