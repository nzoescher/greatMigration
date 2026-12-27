NAV_EINTRAEGE = [
    ('main_page', 'Front Page'),
    ('faq', 'FAQ'),
    ("lineup", "Line-Up"),
    ("profile","profile"),
    ("random_generator","Birdinator"),
    ("info","Info")
]

def navigation(request):
    return {'nav_eintraege': NAV_EINTRAEGE}