from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .serializers import UserSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)

    if user:
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data,
        })
    return Response({'error': 'Invalid credentials'}, status=401)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_dashboard(request):
    return Response({
        'message': f'Welcome, {request.user.username}!',
        'data': 'This is the user dashboard. All authenticated users can see this.',
    })


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_panel(request):
    return Response({
        'message': 'Admin panel accessed.',
        'secret': 'These are all the users.',
        'users': UserSerializer(
            __import__('django.contrib.auth', fromlist=['models']).models.User.objects.all(),
            many=True
        ).data
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def public_endpoint(request):
    return Response({'message': 'This is a public endpoint. No auth needed.'})