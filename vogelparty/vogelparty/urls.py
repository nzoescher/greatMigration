from django.contrib import admin
from django.urls import path

from vogelparty_app import views

urlpatterns = [
    path('birdmin/', admin.site.urls),
    path('', views.landing_page, name='landing_page'),
    path('main/', views.main_page, name="main_page"),
    path("faq/",views.faq, name="faq"),
    path("lineup/", views.lineup, name="lineup"),
    path("profile/", views.profile, name="profile"),
    path("random-generator/", views.random_generator, name="random_generator"),
    path("info/", views.info, name="info"),
    path("comment/<int:comment_id>/delete/", views.delete_comment, name="delete_comment"),
    path("edit/<int:comment_id>delete/", views.edit_comment, name="edit_comment")
]