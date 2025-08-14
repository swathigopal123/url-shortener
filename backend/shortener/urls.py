from django.urls import path
from . import views

urlpatterns = [
    path("shorten/", views.shorten, name="shorten"),
    path("<str:code>/", views.redirect_to_original, name="redirect"),
]
