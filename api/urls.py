from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('login/', views.login_view, name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('public/', views.public_endpoint, name='public'),
    path('dashboard/', views.user_dashboard, name='dashboard'),
    path('admin-panel/', views.admin_panel, name='admin_panel'),
]