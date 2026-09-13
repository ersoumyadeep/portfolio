from django.db import models

# Create your models here.
from django.db import models


class Project(models.Model):

    title = models.CharField(max_length=200)

    description = models.TextField()

    technologies = models.CharField(max_length=500)

    github_url = models.URLField(
        blank=True,
        null=True
    )

    live_url = models.URLField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.title


class Skill(models.Model):

    name = models.CharField(max_length=100)

    description = models.TextField()

    def __str__(self):
        return self.name


class Experience(models.Model):

    title = models.CharField(max_length=200)

    company = models.CharField(
        max_length=200,
        blank=True
    )

    description = models.TextField()

    start_date = models.CharField(
        max_length=50
    )

    end_date = models.CharField(
        max_length=50,
        blank=True
    )

    def __str__(self):
        return self.title


class ContactMessage(models.Model):

    name = models.CharField(
        max_length=100
    )

    email = models.EmailField()

    message = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.name} - {self.email}"