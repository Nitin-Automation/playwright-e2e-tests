
pipeline {
    agent any

    tools {
        nodejs 'node26' // Jenkins > Global Tool Config: NodeJS named "node26"
        allure 'allure' // Jenkins > Global Tool Config: Allure named "allure"
    }

    options {
        timeout(time: 20, unit: 'MINUTES')
    }

    // Binds TEST_CREDS_USR and TEST_CREDS_PSW
    environment {
        TEST_CREDS = credentials('e2e-test-user')
    }

    stages {

        stage('Build') {
            steps {
                bat '''
                    @echo off
                    call npm ci
                    if errorlevel 1 exit /b 1

                    call npx playwright install
                    if errorlevel 1 exit /b 1
                '''
            }
        }

        stage('Test') {
            steps {
                bat '''
                    @echo off

                    set "TEST_USER_NAME=%TEST_CREDS_USR%"
                    set "TEST_PASSWORD=%TEST_CREDS_PSW%"

                    call npm run test:make-apt
                    if errorlevel 1 exit /b 1
                '''
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    allure(
                        includeProperties: false,
                        jdk: '',
                        results: [[path: 'allure-results']],
                        reportBuildPolicy: 'ALWAYS'
                    )
                } else {
                    echo 'No Allure results found. Skipping report generation.'
                }
            }
        }
    }
}
