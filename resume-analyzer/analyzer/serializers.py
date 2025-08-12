from rest_framework import serializers
from .models import Resume, AnalysisResult, Skill, Experience, Education

# Serializer for Resume model - handles conversion between Resume objects and JSON
class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        # Specify which model to serialize
        model = Resume
        # List of fields to include in the serialized output
        # id: unique identifier for the resume
        # file: the uploaded resume file
        # uploaded_at: when the resume was uploaded
        # processed: whether the resume has been analyzed
        fields = ['id', 'file', 'uploaded_at', 'processed']

# Serializer for AnalysisResult model
class AnalysisResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnalysisResult
        # Include all relevant fields for the analysis result
        # id: unique identifier
        # resume: reference to the analyzed resume
        # summary: text summary of the analysis
        # confidence_score: how confident we are in the analysis
        # analyzed_at: when the analysis was performed
        fields = ['id', 'resume', 'summary', 'confidence_score', 'analyzed_at']

# Serializer for Skill model
class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        # Include all fields needed to represent a skill
        # id: unique identifier
        # resume: reference to the resume this skill was extracted from
        # name: the skill name
        # category: type of skill
        # confidence_score: how confident we are that this is a real skill
        fields = ['id', 'resume', 'name', 'category', 'confidence_score']

# Serializer for Experience model
class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        # Include all fields needed to represent work experience
        # id: unique identifier
        # resume: reference to the resume
        # company: where they worked
        # position: job title
        # start_date: when they started
        # end_date: when they finished
        # description: details about their role
        fields = ['id', 'resume', 'company', 'position', 'start_date', 'end_date', 'description']

# Serializer for Education model
class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        # Include all fields needed to represent education history
        # id: unique identifier
        # resume: reference to the resume
        # institution: school/university name
        # degree: type of degree
        # field_of_study: major/specialization
        # start_date: when they started
        # end_date: when they finished
        fields = ['id', 'resume', 'institution', 'degree', 'field_of_study', 'start_date', 'end_date'] 