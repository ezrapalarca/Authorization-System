from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('me/', views.me_view, name='me'),
    path('rooms/', views.rooms_view, name='rooms'),
    path('rooms/<int:room_id>/', views.room_detail_view, name='room_detail'),
    path('reservations/', views.reservations_view, name='reservations'),
    path('reservations/<int:reservation_id>/cancel/', views.cancel_reservation_view, name='cancel_reservation'),
    path('reservations/<str:qr_data>/checkin/', views.checkin_view, name='checkin'),
    path('my-reservations/', views.my_reservations_view, name='my_reservations'),
    path('loyalty/points/', views.loyalty_points_view, name='loyalty_points'),
    path('public/', views.public_endpoint, name='public'),
    path('dashboard/', views.user_dashboard, name='dashboard'),
    path('admin-panel/', views.admin_panel, name='admin_panel'),
]