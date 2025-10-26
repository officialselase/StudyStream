#!/usr/bin/env python
"""
Test script for the providers API endpoints.
Run this after restarting the Django server to verify the API is working.
"""

import requests
import json

BASE_URL = "http://localhost:8000/api/providers"

def test_endpoint(endpoint, description):
    """Test a single API endpoint"""
    url = f"{BASE_URL}{endpoint}"
    try:
        response = requests.get(url)
        print(f"\n{description}")
        print(f"URL: {url}")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                print(f"Results: {len(data)} items")
                if data:
                    print(f"First item keys: {list(data[0].keys())}")
            elif isinstance(data, dict):
                print(f"Response keys: {list(data.keys())}")
            print("✅ SUCCESS")
        else:
            print(f"❌ FAILED: {response.text[:200]}")
            
    except requests.exceptions.ConnectionError:
        print(f"❌ CONNECTION ERROR: Could not connect to {url}")
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")

def main():
    print("Testing Healthcare Providers API Endpoints")
    print("=" * 50)
    
    # Test all endpoints
    test_endpoint("/specialties/", "Medical Specialties")
    test_endpoint("/regions/", "Ghana Regions")
    test_endpoint("/providers/", "Healthcare Providers List")
    test_endpoint("/statistics/", "Provider Statistics")
    test_endpoint("/search-suggestions/?q=dr", "Search Suggestions")
    
    # Test provider detail (assuming provider with ID 1 exists)
    test_endpoint("/providers/1/", "Provider Detail")
    
    print("\n" + "=" * 50)
    print("Test completed!")
    print("\nIf you see connection errors, make sure the Django server is running:")
    print("python manage.py runserver")

if __name__ == "__main__":
    main()