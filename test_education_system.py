#!/usr/bin/env python3
"""
Test script for the Education and Resources system
"""

import requests
import json
import sys

BASE_URL = "http://127.0.0.1:8000"

def test_categories_api():
    """Test the categories API endpoint"""
    print("Testing categories API...")
    response = requests.get(f"{BASE_URL}/api/content/categories/")
    
    if response.status_code == 200:
        data = response.json()
        categories = data.get('results', data)
        print(f"✅ Categories API working - Found {len(categories)} categories")
        
        # Check if we have the expected categories
        category_names = [cat['name'] for cat in categories]
        expected_categories = ['Cancer Basics', 'Treatment Information', 'Living with Cancer', 'Support & Resources', 'Prevention & Screening']
        
        for expected in expected_categories:
            if expected in category_names:
                print(f"  ✅ Found category: {expected}")
            else:
                print(f"  ❌ Missing category: {expected}")
        
        return True
    else:
        print(f"❌ Categories API failed with status {response.status_code}")
        return False

def test_resources_api():
    """Test the resources API endpoint"""
    print("\nTesting resources API...")
    response = requests.get(f"{BASE_URL}/api/content/resources/")
    
    if response.status_code == 200:
        data = response.json()
        resources = data.get('results', data)
        print(f"✅ Resources API working - Found {len(resources)} resources")
        
        # Check if we have some expected resources
        resource_titles = [res['title'] for res in resources]
        expected_resources = [
            "Understanding Cancer: A Beginner's Guide",
            "Chemotherapy: What to Expect",
            "Nutrition During Cancer Treatment"
        ]
        
        for expected in expected_resources:
            if expected in resource_titles:
                print(f"  ✅ Found resource: {expected}")
            else:
                print(f"  ❌ Missing resource: {expected}")
        
        return True
    else:
        print(f"❌ Resources API failed with status {response.status_code}")
        return False

def test_featured_resources_api():
    """Test the featured resources API endpoint"""
    print("\nTesting featured resources API...")
    response = requests.get(f"{BASE_URL}/api/content/resources/featured/")
    
    if response.status_code == 200:
        data = response.json()
        print(f"✅ Featured resources API working - Found {len(data)} featured resources")
        
        # Check if featured resources have the expected fields
        if data:
            first_resource = data[0]
            expected_fields = ['id', 'title', 'slug', 'description', 'resource_type', 'is_featured']
            
            for field in expected_fields:
                if field in first_resource:
                    print(f"  ✅ Resource has field: {field}")
                else:
                    print(f"  ❌ Resource missing field: {field}")
        
        return True
    else:
        print(f"❌ Featured resources API failed with status {response.status_code}")
        return False

def test_resource_detail_api():
    """Test the resource detail API endpoint"""
    print("\nTesting resource detail API...")
    
    # First get a resource slug
    response = requests.get(f"{BASE_URL}/api/content/resources/")
    if response.status_code != 200:
        print("❌ Could not get resources list for detail test")
        return False
    
    data = response.json()
    resources = data.get('results', data)
    if not resources:
        print("❌ No resources found for detail test")
        return False
    
    # Test the first resource's detail page
    first_resource_slug = resources[0]['slug']
    detail_response = requests.get(f"{BASE_URL}/api/content/resources/{first_resource_slug}/")
    
    if detail_response.status_code == 200:
        detail_data = detail_response.json()
        print(f"✅ Resource detail API working for: {detail_data['title']}")
        
        # Check if detail has more fields than list view
        expected_detail_fields = ['content', 'medical_disclaimer', 'reading_time', 'related_resources']
        
        for field in expected_detail_fields:
            if field in detail_data:
                print(f"  ✅ Detail has field: {field}")
            else:
                print(f"  ❌ Detail missing field: {field}")
        
        return True
    else:
        print(f"❌ Resource detail API failed with status {detail_response.status_code}")
        return False

def test_search_functionality():
    """Test the search functionality"""
    print("\nTesting search functionality...")
    
    # Test search by query
    response = requests.get(f"{BASE_URL}/api/content/resources/?search=cancer")
    
    if response.status_code == 200:
        data = response.json()
        resources = data.get('results', data)
        print(f"✅ Search API working - Found {len(resources)} resources for 'cancer'")
        
        # Test category filter
        category_response = requests.get(f"{BASE_URL}/api/content/resources/?category=cancer-basics")
        if category_response.status_code == 200:
            category_data = category_response.json()
            category_resources = category_data.get('results', category_data)
            print(f"✅ Category filter working - Found {len(category_resources)} resources in 'cancer-basics'")
        else:
            print("❌ Category filter failed")
            return False
        
        return True
    else:
        print(f"❌ Search API failed with status {response.status_code}")
        return False

def test_stats_api():
    """Test the stats API endpoint"""
    print("\nTesting stats API...")
    response = requests.get(f"{BASE_URL}/api/content/stats/")
    
    if response.status_code == 200:
        data = response.json()
        print("✅ Stats API working")
        
        expected_stats = ['total_resources', 'total_categories', 'total_views', 'popular_resources']
        for stat in expected_stats:
            if stat in data:
                print(f"  ✅ Stats has: {stat} = {data[stat] if not isinstance(data[stat], list) else len(data[stat])}")
            else:
                print(f"  ❌ Stats missing: {stat}")
        
        return True
    else:
        print(f"❌ Stats API failed with status {response.status_code}")
        return False

def main():
    """Run all tests"""
    print("🧪 Testing Education and Resources System")
    print("=" * 50)
    
    tests = [
        test_categories_api,
        test_resources_api,
        test_featured_resources_api,
        test_resource_detail_api,
        test_search_functionality,
        test_stats_api,
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        try:
            if test():
                passed += 1
        except Exception as e:
            print(f"❌ Test {test.__name__} failed with exception: {e}")
    
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Education and Resources system is working correctly.")
        return 0
    else:
        print("⚠️  Some tests failed. Please check the output above.")
        return 1

if __name__ == "__main__":
    sys.exit(main())