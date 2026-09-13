from django.urls import path, include

from rest_framework.routers import DefaultRouter

from .views import (
    ProjectViewSet,
    SkillViewSet,
    ExperienceViewSet,
    ContactMessageViewSet
)


router = DefaultRouter()

router.register(
    'projects',
    ProjectViewSet
)

router.register(
    'skills',
    SkillViewSet
)

router.register(
    'experience',
    ExperienceViewSet
)

router.register(
    'contact',
    ContactMessageViewSet
)


urlpatterns = [
    path('', include(router.urls)),
]