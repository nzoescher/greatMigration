from django.contrib import admin

from vogelparty_app.models import Guest, Bird


@admin.register(Guest)
class GuestAdmin(admin.ModelAdmin):
    list_display = ("vorname", "nachname", "zusage", "vogel", "registriert")

    @admin.display(description="First name")
    def vorname(self, obj):
        return obj.user.first_name

    @admin.display(description="Last name")
    def nachname(self, obj):
        return obj.user.last_name

    @admin.display(description="Joined")
    def registriert(self, obj):
        return obj.user.date_joined

admin.site.register(Bird)
