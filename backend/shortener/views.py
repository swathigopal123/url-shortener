from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.http import HttpResponseRedirect
from .models import ShortURL
import random, string

# Create short URL
@api_view(['POST'])
@permission_classes([AllowAny])
def shorten(request):
    original_url = request.data.get("original_url")
    if not original_url:
        return Response({"error": "original_url is required"}, status=400)
    
    # Generate random 6-character short code
    short_code = ''.join(random.choices(string.ascii_letters + string.digits, k=6))
    ShortURL.objects.create(original_url=original_url, short_code=short_code)
    
    return Response({"short_code": short_code})

# Redirect to original URL
@api_view(['GET'])
@permission_classes([AllowAny])
def redirect_to_original(request, code):
    try:
        short_url = ShortURL.objects.get(short_code=code)
        return HttpResponseRedirect(short_url.original_url)
    except ShortURL.DoesNotExist:
        return Response({"error": "URL not found"}, status=404)
