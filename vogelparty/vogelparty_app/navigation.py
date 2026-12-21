NAV_EINTRAEGE = [
    ('main_page', 'Front Page'),
    ('faq', 'FAQ'),
    ("lineup", "Line-Up")
]

def navigation(request):
    return {'nav_eintraege': NAV_EINTRAEGE}