NAV_EINTRAEGE = [
    ('main_page', 'Front Page'),
    ('faq', 'FAQ'),
]

def navigation(request):
    return {'nav_eintraege': NAV_EINTRAEGE}