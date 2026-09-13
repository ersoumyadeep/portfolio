from django.core.mail import send_mail
from rest_framework import viewsets

from .models import Project, Skill, Experience, ContactMessage
from .serializers import (
    ProjectSerializer,
    SkillSerializer,
    ExperienceSerializer,
    ContactMessageSerializer,
)


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class SkillViewSet(viewsets.ModelViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer


class ExperienceViewSet(viewsets.ModelViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer


class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def perform_create(self, serializer):
        contact = serializer.save()

        send_mail(
            subject=f"New Portfolio Message from {contact.name}",
            message=f"""
You received a new message from your portfolio.

Name: {contact.name}
Email: {contact.email}

Message:
{contact.message}
""",
            from_email="soumyadeepmridha32@gmail.com",
            recipient_list=["soumyadeepmridha32@gmail.com"],
            using="default",
        )