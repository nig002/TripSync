# Project: Trip Sync

Well met.

## Pre-requisites

To run this project, you will need to have the following installed:

- [Node.js](https://nodejs.org/en/)
- [npm](https://www.npmjs.com/)
- [Python](https://www.python.org/)

You will also need to install the following python packages included in our requirments.txt:

> For guide to install them, see section [python virtual enviorment](#python-virtual-environment)

- Django (v5.0.1)
- WhiteNoise (v6.6.0)
- Django Rest Framework (v3.14.0)
- Django Cors Headers (v4.3.1)
- asgiref==3.7.2
- pytz==2024.1
- sqlparse==0.4.4
- nose==1.3.7
- django-nose==1.4.7
- coverage==7.5.1
- pynose==1.5.1

### Python Virtual Environment

To run the project and install these python packages, it is recommended to use a virtual environment. Follow the steps below to create and activate a virtual environment.

1. To create a virtual environment, run the following command in your terminal:
   ```bash
   python -m venv venv
   ```
2. Then activate the virtual environment:
   ```bash
   source venv/bin/activate
   ```
3. To install the required python packages, run the following command:
   ```bash
   pip install -r requirements.txt
   ```


### Setting up the database
If migrations is not applied to the database, navigate to `backend/` and run the following command:
```bash
   python manage.py migrate
   ```

## Running the project

To run the project, you will need to run the following commands in your terminal:


1. To start the Django server, open a terminal and navigate to the `backend/` folder and run the following command:
   ```bash
   python manage.py runserver
   ```
2. To install all requierd npm packages, open another terminal and navigate to the `backend/frontend/frontend` folder, and run the following:
   ```bash
   npm install
   ```
3. Then start the React server, in the same folder by running the command:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to [http://localhost:8000/](http://127.0.0.1:8000/) (where the Django server is being hosted) to view the project.

## Creating superuser

In case one wants a superuser to test such features and have access to the `/admin` endpoint, you can create it manually as such:

1. To create a super user, navigate to the `backend/` folder and run the following command:
```bash
python manage.py createsuperuser
```
2. Then fill out the requested info.



## Git Workflow

### Commit and Push to branch

To push changes from your branch to the main branch, you'll need to follow these steps using Git:

1. Ensure you are in your branch:

   ```bash
   git branch <your-branch-name>
   ```

2. Add the desired changes to be committed:

   > To add all changes, use `git add .` or to add specific files, use `git add <file-name>`

   ```bash
   git add <what-you-are-adding>
   ```

3. Commit your changes:

   ```bash
   git commit -m "Your commit message"
   ```

4. Push changes to your remote branch:
   ```bash
   git push origin <your-branch-name>
   ```

### Pull updates from main to branch

1. Pull the latest changes from the "main" branch:

   ```bash
    git pull origin main
   ```

### Merge main with branch

It is preferred to merge the "main" branch with your branch by making a pull request. This allows for code review and ensures that the main branch is not broken. To do this, follow the steps on how to [create a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request#creating-the-pull-request).

However, if you are unable to do so, you can merge the "main" branch with your branch using the following steps:

1. First, follow the steps on how to [commit and push to your branch](#commit-and-push-to-branch).

2. Switch to the "main" branch:

   ```bash
   git checkout main
   ```

3. Ensure you are up to date by pulling the latest changes from the "main" branch:

   ```bash
   git pull origin main
   ```

4. Merge your branch into "main":

   ```bash
   git merge <your-branch-name>
   ```

5. Push the changes to the remote 'main' branch:
   ```bash
   git push origin main
   ```
