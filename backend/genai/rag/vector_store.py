import numpy as np

vectors = []
documents = []

def store(vector, doc):

    vectors.append(vector)
    documents.append(doc)


def get_all():

    return np.array(vectors), documents