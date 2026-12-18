# <p align="center"> [AAAIW 2022] DADFNet: Dual Attention and Dual Frequency-Guided Dehazing Network for Video-Empowered Intelligent Transportation </p>

<div align="center">
 
[![Paper](https://img.shields.io/badge/DADFNet-Paper-red.svg)](https://arxiv.org/abs/2304.09588)

</div>

---

## 📖 About  

This repository provides an **implementation** of **DADFNet**, a Dual Attention and Dual Frequency-Guided Dehazing Network designed for **video-empowered intelligent transportation**.  

The method was originally proposed in the paper:  

**DADFNet: Dual Attention and Dual Frequency-Guided Dehazing Network for Video-Empowered Intelligent Transportation**  
by *Yu Guo, Ryan Wen Liu, Jiangtian Nie, Lingjuan Lyu, Zehui Xiong, Jiawen Kang, Han Yu, and Dusit Niyato*  
(*Presented at AAAI Workshop: AI for Transportation, 2022*)  

📄 [Original Paper Link](https://arxiv.org/abs/2304.09588)  

⚠️ **Disclaimer:**  
This is **only an implementation** of the original work for educational and research purposes.  
All credit for the idea, methodology, and contributions goes to the **original authors**.  

---

## 🛠 Requirements  

- **Python** == 3.7  
- **PyTorch** == 1.9.1  

---

## 🔎 Flowchart of the Proposed Method  

The overall framework of **DADFNet** consists of a **Dual Attention Module (DAM)** and a **High-Low Frequency-Guided Sub-net (HLFN)**, which jointly consider spatial attention and frequency mapping to guide haze-free scene reconstruction.  

<p align="center">
  <img src="flowchart.png" alt="Flowchart of DADFNet" width="700"/>
</p>

*(The flowchart is adapted from the original paper — all rights belong to the authors.)*  

---

## 🚀 Highlights  

- Real-time visibility enhancement under fog, haze, and mist  
- Dual Attention Module (DAM) + High-Low Frequency Network (HLFN)  
- Highly efficient: only **6.3 ms** to process a 1920×1080 image on an NVIDIA 2080 Ti GPU  
- Improves both **visibility** and **object detection accuracy**  

---

## 🙏 Acknowledgements  

This implementation is inspired by the work of the original authors.  
If you find this project useful, please consider citing the paper:  

