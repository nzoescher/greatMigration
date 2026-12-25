import pandas as pd
import requests


#df = pd.read_excel("bird_dataset.xlsx", header=0)

#df = df[df["Rank"] == "Species"]
#df = df[["English name", "Scientific Name"]]
#print(df.head())
#print(len(df))
#df.to_csv("voegel.csv", index=False)


df = pd.read_csv("voegel.csv")
scientificList = df["Scientific Name"].tolist()
print(len(scientificList))
