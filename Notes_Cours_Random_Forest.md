## RANDOM FOREST : 

## About hyperparameters
max samples around 50 to 70% optimal
1 feature ok because each time, for each decision tree, a different column
Keep Bootstrap on True, True or False does not change much

RandomForestClassifier sklearn on internet to get the hyperparameters

random forest still works really well without tuning the parameters

use GridSearchCV for tuning
you can use RandomSearchCV for tuning if bigger data set = faster

## OOB Evaluation : 

we can prove mathematically that 37% of the samples are out of the bag samples. We can use these samples as a validation set. 
For RandomForestClassifier, put oob_score = true
rf.oob_score_ gives the accuracy while testing the model on the out of the bag data, usually a bit less than the accuracy on the test data

## Feature Importance : 

It’s not good to have too many columns/features
we have to choose which feature are important based on the information we want
we can use sns.heatmap to determine features importance

### DECISION TREES :

tendency to overfit

apparently gini works better than entropy but the doctorants used entropy for the criterions of their decision tree classifier
spliter best and random does not change much however to reduce overfitting, choose random

max depth, min samples split and min sample leaf : test and see

if too many features are taken into consideration and overfitting is happening, then we can reduce the number of features (columns) in order to reduce or eliminate overfitting

max leaf nodes : lower value => underfitting, higher value => overfitting

min impurity decrease : high => underfitting, low => overfitting


