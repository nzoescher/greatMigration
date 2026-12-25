from django.contrib import admin
from vogelparty_app.models import Guest, Bird, Comment, Article


@admin.register(Guest)
class GuestAdmin(admin.ModelAdmin):
    list_display = ("vorname", "nachname", "status", "bird", "registriert", "about_me")

    @admin.display(description="First name")
    def vorname(self, obj):
        return obj.user.first_name

    @admin.display(description="Last name")
    def nachname(self, obj):
        return obj.user.last_name

    @admin.display(description="Joined")
    def registriert(self, obj):
        return obj.user.date_joined

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("artikel", "autor", "text", "erstellt")


admin.site.register(Bird)
admin.site.register(Article)
