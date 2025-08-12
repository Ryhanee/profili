from django.db import models
from django.utils import timezone

# Model to store uploaded resume files and their processing status
class Resume(models.Model):
    # Field to store the actual resume file, will be saved in 'media/resumes/' directory
    file = models.FileField(upload_to='resumes/')
    # Automatically store when the resume was uploaded
    uploaded_at = models.DateTimeField(default=timezone.now)
    # Track whether the resume has been processed by our analyzer
    processed = models.BooleanField(default=False)
    
    def __str__(self):
        # String representation of the Resume object
        return f"Resume {self.id} - Uploaded at {self.uploaded_at}"

# Model to store the overall analysis results for a resume
class AnalysisResult(models.Model):
    # One-to-One relationship with Resume (each resume has exactly one analysis result)
    # 'related_name' allows us to access the analysis from a resume object using resume.analysis
    resume = models.OneToOneField(Resume, on_delete=models.CASCADE, related_name='analysis')
    # Store a text summary of the resume analysis
    summary = models.TextField()
    # Store how confident we are about the analysis (0.0 to 1.0)
    confidence_score = models.FloatField(default=0.0)
    # When the analysis was performed
    analyzed_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"Analysis for Resume {self.resume.id}"

# Model to store individual skills extracted from a resume
class Skill(models.Model):
    # Many-to-One relationship with Resume (a resume can have many skills)
    # If a resume is deleted, all its skills will be deleted too (CASCADE)
    resume = models.ForeignKey(Resume, on_delete=models.CASCADE, related_name='skills')
    # The name of the skill (e.g., "Python", "Project Management")
    name = models.CharField(max_length=100)
    # The category of the skill (e.g., "Technical", "Soft Skills", "Tools")
    category = models.CharField(max_length=50)
    # How confident we are that this is actually a skill (0.0 to 1.0)
    confidence_score = models.FloatField(default=0.0)

    def __str__(self):
        return f"{self.name} ({self.category})"

# Model to store work experience entries from a resume
class Experience(models.Model):
    # Many-to-One relationship with Resume (a resume can have many experiences)
    resume = models.ForeignKey(Resume, on_delete=models.CASCADE, related_name='experiences')
    # Company where the person worked
    company = models.CharField(max_length=200)
    # Job title/position held
    position = models.CharField(max_length=200)
    # When they started (can be null if not specified in resume)
    start_date = models.DateField(null=True, blank=True)
    # When they ended (can be null for current positions)
    end_date = models.DateField(null=True, blank=True)
    # Full description of their role and achievements
    description = models.TextField()
    
    def __str__(self):
        return f"{self.position} at {self.company}"

# Model to store education history from a resume
class Education(models.Model):
    # Many-to-One relationship with Resume (a resume can have many education entries)
    resume = models.ForeignKey(Resume, on_delete=models.CASCADE, related_name='education')
    # Name of the school/university
    institution = models.CharField(max_length=200)
    # Type of degree (e.g., "Bachelor's", "Master's")
    degree = models.CharField(max_length=200)
    # Major or specialization
    field_of_study = models.CharField(max_length=200)
    # When they started their education
    start_date = models.DateField(null=True, blank=True)
    # When they completed (or expect to complete)
    end_date = models.DateField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.degree} in {self.field_of_study} from {self.institution}"
