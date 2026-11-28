pipeline {
    agent any

    stages {
        stage('Checkout Git') {
            steps {
                git branch: 'main', credentialsId: 'gh-key', url: 'git@github.com:charandhude/sample-playwright.git'
            }
        }
        stage('Install Deps') {
            steps {
                sh '''
                    npm install
                    npm run install:browsers
                '''
            }
        }
        stage('Execute Tests') {
            steps {
                sh '''
                    npm test
                '''
            }
        }
    }
    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/*.html', followSymlinks: false
        }
    }
}
