from django.db import models

class Bird(models.Model):
    id = models.BigAutoField(primary_key=True)
    bird_name = models.CharField()

class Guest(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    bird = models.ForeignKey(Bird, on_delete= models.CASCADE)
    one_line = models.CharField(max_length=400)
    #Zusätzliche infos die für Spiele verwendet werden können



