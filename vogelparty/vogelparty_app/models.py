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
    status = models.CharField(max_length=10, choices=ZUSAGE, default='ja')
    bird = models.CharField(max_length=60, blank=True)
    about_me = models.CharField(max_length=1000, blank=True)

    def __str__(self) -> str:
        return f"{self.user.username}"


class Article(models.Model):
    ueberschrift = models.CharField(max_length=200)
    unteruberschrift = models.CharField(max_length=500)
    text = models.TextField()
    erstellt = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.ueberschrift


class Comment(models.Model):
    artikel = models.ForeignKey(Article, on_delete=models.CASCADE, related_name="kommentare")
    autor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="kommentare")
    text = models.TextField(max_length=500)
    erstellt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-erstellt"]

    def __str__(self):
        return f"{self.autor.username}: {self.text[:30]}"









