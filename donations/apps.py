from django.apps import AppConfig


class DonationsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'donations'
    verbose_name = 'Donations'
    
    def ready(self):
        # Import signals when the app is ready
        try:
            import donations.signals
        except ImportError:
            pass