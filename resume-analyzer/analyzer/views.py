from django.shortcuts import render
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from .models import Resume, AnalysisResult, Skill, Experience, Education
from .serializers import (
    ResumeSerializer,
    AnalysisResultSerializer,
    SkillSerializer,
    ExperienceSerializer,
    EducationSerializer
)

# ViewSets provide the standard set of list/create/retrieve/update/delete actions by default

# Handle all Resume-related operations (upload, view, update, delete)
class ResumeViewSet(viewsets.ModelViewSet):
    # Get all resumes from the database
    queryset = Resume.objects.all()
    # Use ResumeSerializer to convert Resume models to/from JSON
    serializer_class = ResumeSerializer

    # Custom action to trigger resume analysis
    # Can be accessed via POST request to /api/resumes/{id}/analyze/
    @action(detail=True, methods=['post'])
    def analyze(self, request, pk=None):
        # Get the specific resume object
        resume = self.get_object()
        # TODO: Implement the actual resume analysis logic here
        # This is where we'll add code to:
        # 1. Extract text from the resume file
        # 2. Parse skills, experience, and education
        # 3. Create corresponding database entries
        return Response({'status': 'Analysis started'}, status=status.HTTP_202_ACCEPTED)

# Handle viewing analysis results (read-only operations)
class AnalysisResultViewSet(viewsets.ReadOnlyModelViewSet):
    # Get all analysis results from the database
    queryset = AnalysisResult.objects.all()
    # Use AnalysisResultSerializer to convert AnalysisResult models to JSON
    serializer_class = AnalysisResultSerializer

# Handle viewing skills (read-only operations)
class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer

    # Custom queryset method to filter skills by resume
    def get_queryset(self):
        # Check if resume_id is provided in query parameters
        resume_id = self.request.query_params.get('resume_id', None)
        if resume_id:
            # If resume_id is provided, return only skills for that resume
            return Skill.objects.filter(resume_id=resume_id)
        # Otherwise, return all skills
        return Skill.objects.all()

# Handle viewing experiences (read-only operations)
class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer

    # Custom queryset method to filter experiences by resume
    def get_queryset(self):
        # Check if resume_id is provided in query parameters
        resume_id = self.request.query_params.get('resume_id', None)
        if resume_id:
            # If resume_id is provided, return only experiences for that resume
            return Experience.objects.filter(resume_id=resume_id)
        # Otherwise, return all experiences
        return Experience.objects.all()

# Handle viewing education entries (read-only operations)
class EducationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer

    # Custom queryset method to filter education entries by resume
    def get_queryset(self):
        # Check if resume_id is provided in query parameters
        resume_id = self.request.query_params.get('resume_id', None)
        if resume_id:
            # If resume_id is provided, return only education entries for that resume
            return Education.objects.filter(resume_id=resume_id)
        # Otherwise, return all education entries
        return Education.objects.all()
