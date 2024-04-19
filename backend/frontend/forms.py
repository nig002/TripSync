from django import forms
from .models import Group, Membership



class TravelGroupForm(forms.ModelForm):
    class Meta:
        model = Group
        fields = ['name', 'description']
        # widgets = {
        #     'members': forms.CheckboxSelectMultiple()
        # }