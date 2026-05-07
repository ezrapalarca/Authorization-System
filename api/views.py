from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from .serializers import UserSerializer
from .models import Room, Reservation, LoyaltyPoints
import uuid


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


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    password2 = request.data.get('password2')
    if password != password2:
        return Response({'non_field_errors': ['Passwords do not match']}, status=400)
    if User.objects.filter(username=username).exists():
        return Response({'username': ['Username already exists']}, status=400)
    if User.objects.filter(email=email).exists():
        return Response({'email': ['Email already exists']}, status=400)
    user = User.objects.create_user(username=username, email=email, password=password)
    return Response({'message': 'Account created successfully'}, status=201)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me_view(request):
    return Response(UserSerializer(request.user).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def rooms_view(request):
    rooms = Room.objects.filter(is_available=True)
    data = [{
        'id': r.id,
        'name': r.name,
        'description': r.description,
        'price': str(r.price),
        'capacity': r.capacity,
        'main_image': r.main_image,
    } for r in rooms]
    return Response(data)


@api_view(['GET'])
@permission_classes([AllowAny])
def room_detail_view(request, room_id):
    try:
        room = Room.objects.get(id=room_id)
        return Response({
            'id': room.id,
            'name': room.name,
            'description': room.description,
            'price': str(room.price),
            'capacity': room.capacity,
            'main_image': room.main_image,
        })
    except Room.DoesNotExist:
        return Response({'error': 'Room not found'}, status=404)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def reservations_view(request):
    room_id = request.data.get('room_id')
    check_in = request.data.get('check_in')
    check_out = request.data.get('check_out')
    guests = request.data.get('guests')
    try:
        room = Room.objects.get(id=room_id)
        reservation = Reservation.objects.create(
            user=request.user,
            room=room,
            check_in=check_in,
            check_out=check_out,
            guests=guests,
            status='pending',
            qr_code=str(uuid.uuid4()),
        )
        LoyaltyPoints.objects.get_or_create(user=request.user)
        LoyaltyPoints.objects.filter(user=request.user).update(
            points=LoyaltyPoints.objects.get(user=request.user).points + 100
        )
        return Response({'message': 'Booking confirmed', 'id': reservation.id}, status=201)
    except Room.DoesNotExist:
        return Response({'error': 'Room not found'}, status=404)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_reservations_view(request):
    reservations = Reservation.objects.filter(user=request.user).select_related('room')
    data = [{
        'id': r.id,
        'room': {'name': r.room.name},
        'check_in': str(r.check_in),
        'check_out': str(r.check_out),
        'guests': r.guests,
        'status': r.status,
    } for r in reservations]
    return Response(data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cancel_reservation_view(request, reservation_id):
    try:
        reservation = Reservation.objects.get(id=reservation_id, user=request.user)
        reservation.status = 'cancelled'
        reservation.save()
        return Response({'message': 'Reservation cancelled'})
    except Reservation.DoesNotExist:
        return Response({'error': 'Reservation not found'}, status=404)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def checkin_view(request, qr_data):
    try:
        reservation = Reservation.objects.get(qr_code=qr_data, user=request.user)
        reservation.status = 'confirmed'
        reservation.save()
        digital_key = str(uuid.uuid4())
        return Response({'message': 'Checked in', 'digital_key': digital_key})
    except Reservation.DoesNotExist:
        return Response({'error': 'Invalid QR code'}, status=404)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def loyalty_points_view(request):
    points, _ = LoyaltyPoints.objects.get_or_create(user=request.user)
    return Response({'points': points.points})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_dashboard(request):
    return Response({'message': f'Welcome, {request.user.username}!'})


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_panel(request):
    users = User.objects.all()
    return Response({
        'message': 'Admin panel accessed.',
        'users': UserSerializer(users, many=True).data,
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def public_endpoint(request):
    return Response({'message': 'Public endpoint'})