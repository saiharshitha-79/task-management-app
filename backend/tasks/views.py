from rest_framework import viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Count
from .models import Task
from .serializers import TaskSerializer
from rest_framework import filters
from django_filters.rest_framework import DjangoFilterBackend

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'priority']
    search_fields = ['title', 'description']
    ordering_fields = ['due_date', 'created_date']

    def get_queryset(self):
        # Users can only see their own tasks
        return Task.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically assign the logged-in user to the task
        serializer.save(user=self.request.user)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    user = request.user
    tasks = Task.objects.filter(user=user)
    
    total_tasks = tasks.count()
    completed_tasks = tasks.filter(status='Completed').count()
    pending_tasks = tasks.filter(status='Pending').count()
    in_progress_tasks = tasks.filter(status='In Progress').count()
    
    progress_percentage = 0
    if total_tasks > 0:
        progress_percentage = round((completed_tasks / total_tasks) * 100)

    recent_tasks = TaskSerializer(tasks.order_by('-created_date')[:5], many=True).data

    return Response({
        'totalTasks': total_tasks,
        'completedTasks': completed_tasks,
        'pendingTasks': pending_tasks,
        'inProgressTasks': in_progress_tasks,
        'progressPercentage': progress_percentage,
        'recentTasks': recent_tasks
    })
