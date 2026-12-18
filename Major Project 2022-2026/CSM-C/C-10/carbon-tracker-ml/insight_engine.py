import pandas as pd
from sklearn.cluster import KMeans

def generate_insights(data):
    df = pd.DataFrame(data)

    features = df[['transport', 'electricity', 'diet', 'flights', 'waste']]
    
    kmeans = KMeans(n_clusters=3, random_state=42)
    df['cluster'] = kmeans.fit_predict(features)

    user_cluster = df['cluster'].iloc[-1]

    insights = []

    if user_cluster == 0:
        insights.extend([
            "You belong to the Eco-Friendly group.",
            "Your carbon emissions are consistently low.",
            "Continue maintaining your sustainable habits."
        ])
    elif user_cluster == 1:
        insights.extend([
            "You fall under the Moderate Emission group.",
            "Electricity and diet contribute most to your footprint.",
            "Reducing energy usage can significantly lower emissions."
        ])
    else:
        insights.extend([
            "You belong to the High-Impact group.",
            "Transport and flights contribute heavily to your emissions.",
            "Reducing travel frequency can greatly reduce your footprint."
        ])

    return insights
