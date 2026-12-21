from django.conf import settings
from django.db import models

class Bird(models.Model):
    id = models.BigAutoField(primary_key=True)
    bird_name = models.CharField()


ZUSAGE = [
    ('ja', 'Flying in'),
    ('nein', 'Staying in the nest'),
    ('offen', 'Not sure yet'),
]

class Guest(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    zusage = models.CharField(max_length=10, choices=ZUSAGE, default='offen')
    vogel = models.CharField(max_length=60, blank=True)


    def __str__(self) -> str:
        return f"{self.user.username}"





