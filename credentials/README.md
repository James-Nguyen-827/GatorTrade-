# Credentials Folder

## The purpose of this folder is to store all credentials needed to log into your server and databases. This is important for many reasons. But the two most important reasons is
    1. Grading , servers and databases will be logged into to check code and functionality of application. Not changes will be unless directed and coordinated with the team.
    2. Help. If a class TA or class CTO needs to help a team with an issue, this folder will help facilitate this giving the TA or CTO all needed info AND instructions for logging into your team's server. 


# Below is a list of items required. Missing items will causes points to be deducted from multiple milestone submissions.

1. Server URL or IP: http://54.211.146.162/
2. SSH username: ubuntu
3. SSH password or key: ec2-key-Team-3.pem
5. Database URL or IP and port used: 3306
6. Database username: admin
7. Database password: CCSC-Team3-DB
8. Database name: gatortrade-team3-db
9. Instructions on how to use the above information.
   Note that all the SSH keys mentioned in the "List Of Authorized Keys For VM Access" file have been provided direct access to Server via SSH key. Just use the following command : "ssh ubuntu@3.87.28.46". Class CTO's ssh key is included in the file.

    1. Download the Credentials File.

    2. Set Correct Permissions:  
    Run the following command to set the correct permissions for the key file: "chmod 400 /path/to/ec2-key-Team-3.pem"

    3. Use the following command to connect: "ssh -i /path/to/ec2-key-Team-3.pem ubuntu@3.87.28.46"
    
    4. run command "sudo mysql -u root -p" this will allow u to access the DB. 
       Note that after this you will be asked to fill in database password ( Provided above.)

    5. run command "Show Databases" , You should be able to see our Database "team3_BuyandSell"
    
# Most important things to Remember
## These values need to kept update to date throughout the semester. <br>
## <strong>Failure to do so will result it points be deducted from milestone submissions.</strong><br>
## You may store the most of the above in this README.md file. DO NOT Store the SSH key or any keys in this README.md file.
