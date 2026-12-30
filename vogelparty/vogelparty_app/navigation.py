NAV_EINTRAEGE = [
    ('main_page', 'Front Page'),
    ('faq', 'FAQ'),
    ("lineup", "Line-Up"),
    ("random_generator","Birdinator"),
    ("info","Info")
]

def navigation(request):
    return {'nav_eintraege': NAV_EINTRAEGE}