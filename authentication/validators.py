from django.core.exceptions import ValidationError
from django.utils.translation import gettext as _
import hashlib
import requests


class BreachPasswordValidator:
    """
    Validate that the password hasn't been breached using HaveIBeenPwned API
    """
    
    def validate(self, password, user=None):
        if self.is_password_breached(password):
            raise ValidationError(
                _("This password has been found in data breaches. Please choose a different password."),
                code='password_breached',
            )
    
    def is_password_breached(self, password):
        """Check if password has been breached using HaveIBeenPwned API"""
        try:
            # Hash the password with SHA-1
            sha1_hash = hashlib.sha1(password.encode('utf-8')).hexdigest().upper()
            prefix = sha1_hash[:5]
            suffix = sha1_hash[5:]
            
            # Query the API
            url = f"https://api.pwnedpasswords.com/range/{prefix}"
            response = requests.get(url, timeout=5)
            
            if response.status_code == 200:
                # Check if our suffix is in the response
                for line in response.text.splitlines():
                    hash_suffix, count = line.split(':')
                    if hash_suffix == suffix:
                        return True
            
            return False
        except Exception:
            # If API is unavailable, don't block the user
            return False
    
    def get_help_text(self):
        return _("Your password must not have been found in data breaches.")