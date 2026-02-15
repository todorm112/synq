import requests
import sys
from datetime import datetime
import json

class SynqAPITester:
    def __init__(self, base_url="https://smart-metal-cards.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {json.dumps(response_data, indent=2)}")
                except:
                    print(f"Response text: {response.text}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")

            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        success, response = self.run_test(
            "API Root",
            "GET",
            "",
            200
        )
        return success

    def test_contact_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "company": "Test Company",
            "inquiry_type": "software_pricing",
            "message": "This is a test inquiry for software pricing."
        }
        
        success, response = self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            200,
            data=test_data
        )
        
        if success and response:
            # Verify response structure
            required_fields = ['id', 'name', 'email', 'inquiry_type', 'message', 'created_at']
            for field in required_fields:
                if field not in response:
                    print(f"❌ Missing field in response: {field}")
                    return False
            print("✅ Response structure validated")
        
        return success

    def test_contact_validation(self):
        """Test contact form validation with missing fields"""
        invalid_data = {
            "name": "",  # Missing required field
            "email": "invalid-email",  # Invalid email
            "inquiry_type": "",  # Missing required field
            "message": ""  # Missing required field
        }
        
        success, response = self.run_test(
            "Contact Form Validation",
            "POST",
            "contact",
            422,  # Expecting validation error
            data=invalid_data
        )
        return success

    def test_get_contact_inquiries(self):
        """Test retrieving contact inquiries"""
        success, response = self.run_test(
            "Get Contact Inquiries",
            "GET",
            "contact",
            200
        )
        
        if success and isinstance(response, list):
            print(f"✅ Retrieved {len(response)} contact inquiries")
        
        return success

def main():
    print("🚀 Starting Synq API Tests...")
    print("=" * 50)
    
    # Setup
    tester = SynqAPITester()
    
    # Run tests
    print("\n📡 Testing API connectivity...")
    tester.test_api_root()
    
    print("\n📝 Testing contact form functionality...")
    tester.test_contact_submission()
    tester.test_contact_validation()
    tester.test_get_contact_inquiries()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Tests Summary: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())