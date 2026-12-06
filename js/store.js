(function () {
  'use strict';

  const STORAGE_KEY = 'pinu_rahman_cms_v1';

  const CATEGORIES = [
    'Childhood', 'Lifestyle', 'Landscape', 'Heritage',
    'Culture', 'Travel', 'Food', 'Reportage', 'Festival', 'Aerial', 'Religion'
  ];

  const DEFAULT_GALLERY = [
      { id: 1, title: "Beautiful Station of Life", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrByvirWHULMtTQybFoohG1D-r0quvFbDX65ZhDOjoUvoWSFY-dY98MR8jo8A3gQuhA57go44ZEH05y1EUIArlQ3ItSD12KVUj5uEw-Udd-1u9tQmH4DuFA2Ekv7QOcwtBIAgGH7Uoela0SgkjfDlsH5BoOtiIWSGHYrtZKxL2Qq680kD03Fa_X_uBv8WpYBzDGDObXp5-qh-WSriJb3VJ3FJ4Kg7fJ4LNxEa1PoZAgb8yM" , visible: true },
      { id: 2, title: "Bound by Friendship, Surrounded by Beauty", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDp_S7gIPJ2HbDyQfLaSAQ_6oxJkn_njSPrnXM99-RLoynQ7DpdiZnY80zjKMcqGKRDVzVr6WygA2J_O4vXxUiniiC4FCkdKRW-QrFFTA3TWntCe1bDKxGfe8q4rUfNbhs_dXxBn-jFU2sAmRvm5mP5qWNWSdCQ1u_jweMGLcktpzsQcPizmhug8vPZUfQbTurxEV1_Io-ZOrSMus0F5YJz0FyBU7QcnGX4LdiBvG1krg" , visible: true },
      { id: 3, title: "Emerging with Purity", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDrzRTmymyehqvny1Kf455e2Z6MaZEalrZumCcS-MYzllLZ2EM5OEHH7_ERexFkoVsbfzimAWWanD0fYWLP3vnPR7XsVtKGVAYMU005V-co06smMDZ_ZZx-t9l-4uXbCu-jNRXj8ZJaj7EK7G0KPzLaqsNCF2pYDrMYRHR7jPLuxBlB3kHHajZgUheNS5YPPfgmeuCRmOBklJWolLN38jAAC7fcNrDZLtIdUqbU25criEI" , visible: true },
      { id: 4, title: "Jumping into freedom", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrADnzAu86Z1eRcg9KHabhxMguPzvrk9EyqYFrHSqlIWBpARcWE9e11ZrGETVX5uhilcg-OQ-GzsagLOVk2NWUMFPfngyz6Vi97kipjP7Og27xtFK-EGfhO7bhHA0nGSUgr6Wow4oGpUJKQhUxbmuYWxMD6F7QBVWrRtIkj_m-Lqfabx9n6hW_4kkrVqqYDjXXKDLFywyL0NeIrlphzazhbqtGGkenqUzUPyK8Aj7AytWjc" , visible: true },
      { id: 5, title: "Life's Beautiful Stop", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrBj39cirpL9XBc0XaEa_higca2ZxjwQRfRM2uh1FZlQjjgeivgJCe_LZSNMGv7zUToXwHn1yU37WvTLq5QQfvkQOHqKL2cdEi5mvLSlYnJTf-gEdc4yMi-jTcM6EDxKij24JcQV6oDJUvuUVRMVjDl1srPS2d-wJIfjUPTJzLn2sO4w9Ny0OSe4IPfPoP_haN9fpC582V-rllJjJUdTonJqWCrZcEs0BBiXtJRpSPoDlzk" , visible: true },
      { id: 6, title: "Life's Serene Moment", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrBN6ljWfzigebKIS80CdIIejVd26G-wfysnYaxTRlQFiprxsFBzvDc9QHKe3ztKAp3SsH0VeELQoG114N9qZmT3z8OmLhMP1XCqQxpOmI9aWA3-0weHLHt8dgXthj30pELFBpCaOjb0aBfIaINZxRKzSz9maAuYtM4isdoxOu6YmpHr7GJvXjCh4bJZX5AIaqc0NZSBG9Jv8lcpqgIRENfeFyQ87TbpjxdA0GdGQRpn_mY" , visible: true },
      { id: 7, title: "Pride in the Air", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDqNOa__v5Vr8Ojum0areDlbWfPCzw8YKA5UY0JYLNNNIwU0KWK4K3e8BNyu2TSjcWVYiyD2uU0DM3B43wRVxHMAlv11L7WxdH7GZrRU8ulq47Xks9f6H34D4NmK-gdSf_dFGYD2MdukWTFSpJlM_N6s65Hi6PCTm7_0oBV4dbIETe8kclFNbglrJc3ezr4sMy1lJDisfC9rOvz4ksIJcy7whAYw8xJF731Nbi7G5qlBA" , visible: true },
      { id: 8, title: "Simple Moments, Pure Happiness", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrAZtqi71lmfERgaALDkCRiyn-xTPAY2vbB9fV3cd4dvV5ByAdvYn3ut9gfnp7t-ARpZ8ETYfhdtk2AhCEYcSB8jJkjfm2EMf4ix3W4RzsTEHj4S1wLdgB9B5gmoiBKyDmNkcrMZmgoFhtOcMCRlQVEA8XGBOXTkIAcOMNedLEwbc0DY9_2IYA-APeI3M0JEZ9F1VY3IM-lysq2Tp6m2okcGUWwR3gRL2pK985m1gY0C7eE" , visible: true },
      { id: 9, title: "Small Wheels, Big Adventures", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDtxIQAdKi8EtFKjcqCEmoN8q1YoXFngYCXaHIoGFPZ0KhAD2fcVpWvfSkip4gFAL7Gf0uaeico77KPcgxXUR4jp-mUX_jV2fHCjC1jjjczSDUF56DDY2JWkbnOX6VtRFUy5ZGbCy0vkAckf_HMizYvZBpoQTNwKaaKrMTJ5CtbX7InWTcI45h7pH2zLSv3mwkoC2IwMtuI-rTZQqakheTaT5fGkcaxY_1VL8c59bj8Elo" , visible: true },
      { id: 10, title: "Smiles as Fresh as Pineapples", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrCV-UKlEGb7jrEyQyLr2F9TO5K5ro0da_SJH72dBKMLLe0Cd9TOU28GlH2EMt527waWWfP9N8jZOqgQh9xJu02UhvaRkalasIifQH9ysRQ6hbES11PZtzGY62JgAPwYdQLHfxJMTIhTNFBIYzOeaovcThF7q1TF5I7eQrvM1-tnlYoegjCMWdGuT1KzxJHEwyoiH7JgtB2y2e22eHKpKAyz3cML2aRbfZ0kUfbR0vhBpA" , visible: true },
      { id: 11, title: "Splashing through Childhood", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrCDbUsq3QjKawb5nd5RmtzgJAf5Ng_U7ZV18X5QN5YjyMcW858mZL3-zQCO7vbElHZ5rp0gRX_rUB2EBOvU5kGPeaPFH4ONtw0wd4nO6a54iLEkMufaEs7srgq1mfTDheqs5vDRwt_Kwcgf6moD9wZ2l7PkF-LXtmaQujmPsY8Np0uVidCITRqYEsNtpXGmTeam19sNVgm4jWM5UlUQcon8Ej9iCEWmSqeqtV7FkoeVe2U" , visible: true },
      { id: 12, title: "Untitled â€” Childhood Series", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDI6VXKZXef7FXPpc2elHGo1sYwlLIwyq0kn881G2L-pk46jLexkzH-E80HmG7qwk8yKZVqDHTHg8EM5QqCB7GI9Vtg-o4_qnSR82eA2P_6aQekDet319CKCVlaW_pg3vlru_G3A-1kxusil8IjGrEvKwwjDZ__cQ5MyuCMC6cAsaiv9uaYgrvdDel6TzHz4CMKeSerDdidizf_zb_wDH0ZZzoO4g17VtnWcC4VsnruqMY" , visible: true },
      { id: 13, title: "The Splendid Journey", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDAZZ2EXeEAOGSG4veAtWkbgYQI6uUN6Ljk2BeOCCqa5bc7bs_066fFiU63ardbjb0u9cSD2GGnbvPgnV0b_tWi5OoO94ZvKvzX4-eer2SIqMgObDrN3ratunxhijjkm3FOgXycmP8HgnnxG2-NV0pT4gowOhxiI4tskZ4xpeWXXOKCIxo6uO37ws1oXZrTLs6FcISBmGZQqNXz-kFB7ML7aOuWq3PCiAPpFoHC5D-yN0o" , visible: true },
      { id: 14, title: "Two Hearts, One Rainy Day", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrCbDBpZfv2ni6eoduG4En_It14l9VuM_3H4gfM_sF9xWURAlQ6ylLO-Q87m2qQ7oLw43GFHjWAOSSMZpDTyQkHZKtZZFsED6YKL1D7XbjCcVuwHem9Q-cTA4pxSmrELE5wy-aMXzCeHtmJN8cv-yn5mP-pskhth6iyE4_pnWWwwecoVV_a_Sb9HgRc2zy8hD2cayVJwBWZ1eNiFv-g-iNTMlewj7LI33F-BRMYdxPgCiLo" , visible: true },
      { id: 15, title: "Valley of Colorland", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrC3goRbZ2x3XpLRBMn8cvCULB3DRVNBwJl2AuaMyOzMtzCDVvktCMAqCyaLjNv-nU73DqmioVOqIWI8RuvwymfZAZ2CR-gfh5-3xIBTPNAGnGUDI5Tfoq2LBro9V5qpRFpwfEOQVWwZs1PWPI7pMnzd6Bl3q49EJ2PYDIHV57be4Lj2aU_Dp6qg87MibKuLdidWbT30REb-XE9GMEu-2mVal0rqGQs8vpSmly4g49YeDaY" , visible: true },
      { id: 16, title: "Waving Our Pride, Together", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrCwTgqfI5s_xsoCXXroihLTrkIe4fit3zxKzafaGQnkliJe4Sm6rf76-sbBwT8xQmKF-rWdOduaujW_ysMblkeDFwPimaxxGHtDLEprH1aiQaOQTZxj4ti9V3ahkZQpIAglW_fZUJjlv6PhKpFyPzZ9NO4aATsmaURBHr0lfz8rb94jsAQChFUTE1qRKrOSGxaW5-pGiVeqcrjn4hkBZlwI7anaan26G6vjXoul5R5l24M" , visible: true },
      { id: 17, title: "Aladins Lamp", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrAYwYUQ25u6o45vDtnLQ8tlBKtI-4SEKSuLma6tmMnlhfv9xpgA6TzbUYMgmiti5YruZsFjgPBGayh3IPybtw76z57yzh3KS0Xvpa91WW92848z-uH3bxdtewYBbVUGA34ItkV3JeGn4fV1CP2gYqL-u9wDmxNvguFR9a24vVQ8yTARbYLmV35Xz1gMAK8GiWdnsJ4OrRsuOj_Zv-unKqsVLcN3QUsJh9B3Pw1Ku4crehU" , visible: true },
      { id: 18, title: "Aladins Lamp II", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrCMFfqwwlWAui8ADvU1jKzLpQUYRELwDAEDyffpOBvFV8ehC2XkG48rj0nxK3iPb3lg17dU8lSDIm5AfadnX677VLJBJq7XGqN0G1dhoiz1Q96P9UVRE6-0O7T8aoPhF3RwbfX81bmessB_uAZP8jkD77E8Cg7lBg9QZ1dtnPKnUj8ai58kgPjUE1l_gsKJtRr2wigfR_rZeZn3ktpN6c0QduHPxsQGyZUXziXhSaRdEhY" , visible: true },
      { id: 19, title: "A Frame of Friendship", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrBDULzqD49wwEC5U6laDjDUl78lMtzroB5RiQ_9oHcQ4_J66Ey-Wzosgcfalt2uz2Tg9tbm57wOBgZgT-WCq_CXN1ZtM9EVtWTR4dduE-mOghybVOQD-SLza2goLJF5JYlTj20Z1rMq951nWze5LMPpGUPLUvUWUyuO_wF-upHZDeG_VOt8nFhV2OdgId1CrI0m4nVLEl1XLRI8TPIgSq2ieVWXFaF_NrY4CtR_7XoP2L8" , visible: true },
      { id: 20, title: "Market Hustle, Selfie Time", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrB2XS-2wP2P5ZwixEMHCg3wb-hbDymu0jQT_G7F_s_q2wWhZkxzLvzE29ImMffMurKwEeTxLaluQqzdJZpidLBo3CMB3jxm1It3Hb2c2z76DiFEuULlD87bgaLSN-sTBDdIPrSX_0YPFMh8eb98DM-hpGQlHKLGsyi_iv73rnfJfa5eoWJjIELe6_84xBYOMiUqOQs7s8vlItRbESn_RO6Zhb2BBTHcsJhzJVQoDBhFj14" , visible: true },
      { id: 21, title: "Lost Childhood I", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDV3RjQdE8CndZ6nVkO1mix9ut6fmWSc0Wc0YHWgvxxuYfFYAZffcajYz9EXdSti4kfV7YS8Yo64iPbfW5NuloI5YzTKxgIPQ22ArZnMUrTISDk8gdCpe_Fcdu-g6zj6AEKKvottDFnBOa0F-sHjBqRv774xf94ApR4XMuayNjvWroZofacwSvrioK-TJr9U-r5YCdK61WYH_Ex6nRWqxNp3IssY_yOSwl16e2ZKkHdhfc" , visible: true },
      { id: 22, title: "Lost Childhood II", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrBDJoHAl2D9DvF4dCQxE-l3EXG54ymWcVDupKe6kVCNc4qLocs8p1zQweJSkYSTUJBY8fmAkB--CbV27R8mfulJxreNUrR8XzMM-In5CgN3jrMfMOMtLb0T8sLkMAIYJfq0BOIN72qKkQRFu9h0FquhkPZn5_l7lcndloZxfyhfNcwOE-fu2xp-TemYcwUBdk6Rs878oIegS-kFXlO2irc6QH0reGnQodCqRKFcWWsPtw" , visible: true },
      { id: 23, title: "Lost Childhood III", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrAKCg6BYQqCoKHYW4b8PZcVhyukSOUkP-DNGeaAdxWJ2FrSEM-5dR3pHLFC1btsGwJDX_pBj7t1jIW0yLLY1is9lrEtlLbESmgVzVM7JIz1dicwe27Xkadwyj0Xx2siUeLDnHWpxJ35Bv5Wol2FT_aAr9kpDYyX5rgOnebUZZCkbQyF6x0SJvplsJfHU1IjYE9WQEByqff6Iu2PavXYcILn519DaAQRT6tkfipXN9uawQ" , visible: true },
      { id: 24, title: "Lost Childhood IV", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrDeRxeOc9I5oyRRxNyy6TTVhF356snfM3LmpW9QZ8ZdeVByfpNUav2sH7QQT1qEO0nvuRsHW8q1uVn4phUEQ1NYDIs14fhTjV9mgoWUyWSHqSmdba_CNnwmEmJPCoLcrNvL43WkSvPYIgjl71eG4NfGJH0hN5BieBvd8aijGJBLJrv700s70PbaoRpMZ2N1suUYreu-DCmTOtjlSWVZGuPP3ZShNsTWmCu8fXGwFP5cnrs" , visible: true },
      { id: 25, title: "Lost Childhood V", cat: "Childhood", src: "https://lh3.googleusercontent.com/aida/ALJJyrBmvnejxHvPwiF2Tuwzw6k6EKQlS5Y9eKQuTxRUrpUWI1B-5CZdYgpQQB0F8ZBKG_gWdUwQ7Y5D0WyKZv_BACXxtAr1Tp5i4TNMkfVKqE2g_rYZIlSvNvGrpJ4G-nxaZeZrtr20YUYM9tndDURYvSa9o0ue1XjhgCpvnpI3G4HXWtRW2KUXirNfeUraSzqSpqFfr56aUrYRSaA6PE2aRUMOwx_fFxPY9klmjFmCWQMEoQg" , visible: true },
      { id: 26, title: "Fog, fields, and a man of years", cat: "Lifestyle", src: "https://lh3.googleusercontent.com/aida/ALJJyrDlqOWPTy1nWlBQBKjM9t-5Ro7i9jBNDaXfHJee_dH-87-13qIiqvBMnvFUhRaKNlxwb2yD9HHZNuYlvX8wn6_aVg-fMPfsv-7E-CZKdd5_vDzpEnXKxnyDqsX6ruFuMVBBY72X56GxKSia0aSq0ItX0MgiXdapOwtGjxxwmydU_ZvaZqLkaTyurXBKjSZ7YZsbxiKdjc-O8PlpejHf6bJ7-HnpeNYf6l50Ede25pMcWZs" , visible: true },
      { id: 27, title: "Green Delta, Where Natureâ€™s Story Unfolds", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrDv0fwgZH-0F0lsQsm9Jgfg7ctJbk30fUThEahduCf2mgWOoL7OiZM8ePdqb02MVGxarHkxlU0d2HdZXBWcCtD3hrLjzxzzpUCA6Ex0DeFqjWliZlXceNTP338c2PaI8lbnJJkIfS6RuRvncr2bP9GE80xXp1VSqx6WC3KslQIKLLNv6VC7iuBwMcIj-R9EF1_tQWWIWcIAEGh2Qg_F4MqhljNo5Z02ZFyyUZE-WPmJwQ" , visible: true },
      { id: 28, title: "Endless skies meet golden fields", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrDfEErY-Hp9lBM_aRNEry6M3vgcVtSjsujcMVq8KOAvQDPCCO7ApDS079-nLm6-1A3g5tP7a_AQRw62OyNI0sRhxdDVKLph61sXKvmM5uRe-Wn__yuMoU-5Y5VE2nodSv0P4cSCLyG52d6LYTAvICbBeDe1hUgZ0Vn7qS9HEz6DVOcomIC-fro3XjDy2a5mFXy5c4rO9UVcS1OnfamV8JpipaGjau7cJkFEbtMtviiNpxY" , visible: true },
      { id: 29, title: "Rural life in harmony with mustard fields", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrAg3B3R_B-BUWNNsagOGSx9exYhcAbMIXJa-Pi1z2CCWr1EBxYyWJqo7k_X7Lhp2Zm-GwwiqPbzCChkOos-pqfsJwMskLVd5T7RvYgN5XX03s-WaQfD_oX8KU64CJWMN0euu_IjtuyQ4FBe4sXQqisSFrF1WbOYp_kg5e5GRYv5IlS4VOd4jz2IqUxdsXkYdHrF6A_DGRbznRRvjaDYgTU_5GAAw7o9-qiltOtqYno2EQ" , visible: true },
      { id: 30, title: "Serene Beauty of the Wetlands I", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrD1iRUyobOS_I3m2OH_zh1u7OL0NHICikUPCzvmur06rd8fOPtN7noPpdQehGKpXHRC8t3TvkE-UZYWVgH-Pjuh1DEA1i1gWtnWWJx73PEq5JGMesy4L_kkXvRu0IM5waNsXEE_DZo7Y41BMbOvX6E99Tb3iw4mHB5ontbPsrUj8r1alETKd7Vk6g2j098qP1YXVnqG7wlKkMCPwmMailycpe2u8nBj_ujHTV2XsXYLqmY" , visible: true },
      { id: 31, title: "Serene Beauty of the Wetlands II", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrD6767LtYfvh5al4Tm_-p7Gxd93sYysPWJJJTQtgIzEYIRPUpZb4Fp0s88dPrZQgs1db9X712lzJ7aE2bRQS84_J-oLdJ684ulXuij81dP_qKj5amc2rWVoecetQalkwc9ZvtGKuG6UnqXrbe06l3LgbY9U0ukoFbKg4bNilvU6-6CZ_vNiEWFZ75RqMrEwkTgJT8qYqviIrkc7f6UJHrLOaDakWs77VC2G2tic29act9U" , visible: true },
      { id: 32, title: "Serene Beauty of the Wetlands III", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrCVnZYFjnt6xteZ6oejZdBtKIhBc0tualTZMNeTA0dmtRDVukIw6lrdgdrWCmyRoHaeBW6DJBORKDXUQcpJ9ecdBbDBvIhnUYyHynlRJ2GOqa6nHr7X7Oa9p0aE6758bCvASn3ltPOrNo79jRRk7yxkCL-P3J-ddS7hQ8r1JiGh8FQJf-AHa0XIn6HLxRfLG5nJt6XgI8N5soPv8aqe9fBV47eMEG-t9LXZwtqzRXCvkHg" , visible: true },
      { id: 33, title: "Sajek: Where Beauty Meets the Sky I", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrCR5vWV1kVu4nqEnHr8xdpsJ7b_kQP3yf6qgDwHb6f8qfmDm7Hi1ENAxCo4KfB5py1R8apH3JMJPQRyFranPpljf7BWKMkjYOCXB4CyZ87wsL1vAEZskjplIus9pvuBtbTFMA5OIKW2Tnu9-z01E7kZYTahFnb5Ggs8iKPenKaPaI2QXahNMIAIdQqV54p-HSgRJo-z6MsGyETTYlBufwR5DtiZmRH6gbK1An1YcqZEVjw" , visible: true },
      { id: 34, title: "Sajek: Where Beauty Meets the Sky II", cat: "Landscape", src: "https://lh3.googleusercontent.com/aida/ALJJyrCiNqQfT59e207jCf523NqvQ-R7eeOEovJvKsTdFu51Ldk6jMV6mPhIscNYnd1zlM4QNOisf4jUKq0zGduyBFl2fOcQFk8opmTtauXLaLvmt3g9GtZ6hs8r00oWeOdezlgH1LSjBLyLq87TMUQAyIR3Qo19ClZBoIs59P6QM8e3KdWGVdhX_DC-kUVzHb8SJpWRkT2W3n7aDahUJ8VoDxhzLwKHfI2UckkD4E0-IP0vJEc" , visible: true },
      { id: 35, title: "Behula & Lokkhindor's BÄsorghar", cat: "Heritage", src: "https://lh3.googleusercontent.com/aida/ALJJyrCNbECedasmbVDIGFaDcfGjvPbyHeuojfhMt69t1hDpyRWeA96N4p0M4h2POzZQr3QYSRXpB4YuSrb__-wRmpp81l9PFBBPhmUHexJQl-OrlyLtEZbjHuxGoycwrvxMVXWO6D49PXIf2Pw7Kb-nPRO94oVofcD9fxZ6at2ys0OfnFyuTLY2MIysLzba4OSWLt7vUc5T0yTX03wXz1_7lo1KjQ0MhP0a7PlrfKZtMAQl8JA" , visible: true },
      { id: 36, title: "Gol Talab Pond in Old Dhaka", cat: "Heritage", src: "https://lh3.googleusercontent.com/aida/ALJJyrDpbFR4FmDhqLsqZBbXNDrODSz83qF5i0eRx-eXSKgF8AK4S582Pi87jXrVCOoZ2IwnPZMjeNEPtJmuaLNcwc5Ie8HS4pSBf0t7ZrSC5i6MIGM1HhoWaYGO8Sv68ASAEPHVhZjuRnq8QLwMJ3Dn0yKOTf_ugoHUx8n8zTpU5Xekwt2S80lL6n5efeMpH4aHso674XC5qGW1sRgqHiwLzBJ8wcPZy_yQtEBu0ZmVGFKMOMs" , visible: true },
      { id: 37, title: "Traditional Curd Making", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrBsW7DZrHp5jrgiBtAZ1tXhHEBBRVhlzb2tg0BC-C6r9I6af-GJSsLVD-mnxE9mAho0bpzFzgPlPQzmorkgDAqywl9RXZYNk9XN0NzA452a9zefHKjnj8ZeuvxW6dAy8LgCluGvKqVbO_HWzgEnITMiNhYPkAGt1hsfOajx-7-M988KWMl5nzkQDXIp_1ZzVvNxxnl4C4RGV2Lvary0qEyUzR1myvmROBcTjdKGS6HELSo" , visible: true },
      { id: 38, title: "From milk to magic: Curd-making in progress", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrDordkc7Q8I6YXGBzrABEGe1svOmY3hlrh83x6t_0gAxS7pRwvWuPiy2FTCvoxCFgAPvrQpZJJf27nDc6SvJe7O_I-iWGw2YqkwO8EeY86uFNIqA3wUQS1WFr8XuknHG8avl3Ei_5icqJgSSatwekS2PPWr6zhEZDYb0FXA1WPAQKmDF3bEY9-zmr8ngwpdkJQ46nC49XkPXldfNwnPxFhK9mjgn_qk1zecS4oKRYSQ_LI" , visible: true },
      { id: 39, title: "Traditional bull fight", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrATNOlz8jmXUAMFA2zmxCRzEcV4kLFSL1wc4IqSuYc6UE-pJz1HfTK7fc221PAlf7MZmVEfPhMBYJkyDg-_Tw2JSR-bHpRua1BkAKKvFe19N2gp5Zo60TZbUF5LYeQ0PbUx410DmfdaGMON5ebdc3fnZO3mvlS5b7JCHIKiRM01cUGO7vVbty-pucxGmMU02f-3h90lDVDynwY3uHCjCtG3CqXbUSxtDIadWzJNsHeArQ" , visible: true },
      { id: 40, title: "Circus: A world of thrills and magic I", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrDrC8Fi0Pz4C9EByXzH7kqq2KZSMspeyza406Nb_-RWc2l6i6LZ0iyocfd4JCKx8f6H36x-bFvmWp8k_8I9BeUqTlpLE5XOfvhFLLqRtVnQd4Rr-6H7RFZ2YwwSoM1-ro9xBd2h1FBD2zIgOdC6iQMMYsh61184fYnQOn2kvlgKwMHqAg_J2hwx5wsEMYavXFyuRuHtLd1Eyl7m3bNUgqzCcjiBjQs1dqBE3mtJj7bYsAk" , visible: true },
      { id: 41, title: "Circus: A world of thrills and magic II", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrAPMSYu7NOqkTelOpYF939CZ5So5PlfSA5B8Pc-Of6LOJNA78HE2rDU4WpLHLrYKNyy2Ay_F0fuW7gnVDS0maRsyqbTHZ8ud0VwUX7n-AtXxNqgSIxmz02U_T9jp76HBc00gFLym6YHRsZxddcxO-S5aD6tfqVrwepULDe1BkPJBrzcTYGkPLWlb6RlAJfC-rrsyd7pDsUh29Y78BxUCIhhrrn7j5LoUADt97v0uAFMW_A" , visible: true },
      { id: 42, title: "Circus: A world of thrills and magic III", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrDSnfB_mqCu3rStbpjyobIbM4gMey_W-gwWtlsQy5zH8CHZJER5-SPdn1D79jMISqii3-_MiSxde-ov1FKDwrN4fZzs4reLyHut8B84Z1LRSg5ayttSKqkk1BgQojbWUE4Uz44iLQJyX85IEHnmTrALWG0-n7dijqPhAzasXi3Z8s01Rnir1wlSBaoR7qWS5vIjLGiT8Nj7D7B0IYG9okkaCsr_vkL2emmtsdVGwpNBkPs" , visible: true },
      { id: 43, title: "Hadudu: Where strength meets strategy", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrDiEx5bKXPP2jjcz9VgGNvWAb319hN4oS0GyPeKnC9VEYEYAXl7cWX_lIGvSxVhUc4iyfA34hmD0VbHcc7zYU3Me6nXYT3iTpUspsFfDR07dfhBMnH5PF_CVjePtXQ4waeXYGRkwNP3zx-xwSTErVhKB5XoMtxdMUVDuhEMATeRd0eDNO7jeSxsgZZp0MNbXj67zyaTPNEPFgbk_Bmtcz3N2i1p33cfLwesT_NUZEsGSe0" , visible: true },
      { id: 44, title: "Tradition in Action: Jabber-e-Boli I", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrC8gvOSELEgta2yp-n8w6xaPdWeth8E73oT6pyZAD5ztvmVgrok_RImHFqYjIZsr6CiPoWU0M1voJL0NyaZCAjHsCGNdLEuUELjz8umNRT9Z6XWbkYqxRuBaH8R2W67789mspEAg1d_lWHJ4pKhcKHO_FvgsOclv4fKrXYLjWddUNr0cCTofWLNCQQkidE92_jAwoYXypl_Z7kccF_8Ej71t_IWclE1QbeOLOmgF2xLhw" , visible: true },
      { id: 45, title: "Tradition in Action: Jabber-e-Boli II", cat: "Culture", src: "https://lh3.googleusercontent.com/aida/ALJJyrAPyE4KLtDugLirw94DieTsp2piIgn8vF26gDK61Q4afPzfqorhpol9m_qHxtP8f7L6uctVw6Q9XQ3SOftH1zEmoR75kmu3Lfs5C4Md6HapbRHcwuf-IVyw6eQxrwIBeoCDiQNt-i2kMrOr__0V2uiKqJCtIrqxFuzehhlmxX2Zgpbta36RApxVFTkWWP9631qKQAaz4vV_6szDKM8jx5aQykWlWWeHg6D6SC6sFNmpjAw" , visible: true },
      { id: 46, title: "A sea of Knowledge Under the Open Sky", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrAo4IvJk1brXfg6KPmGmK9_9b2_SW53nwoaAwoQoagD_GQZP0eTyZkVOgw_3r3lkjcUOFJuyh1l2HR2Xd9X_qPiX7hOn-SlUKykk3MDrpk4rD1t1R3YKtb1kyOgEY5wAIiGeAXwoTqMuDDzuZlG-R6GS2jUKw4yTx2HleVWdTqMnBq-10QQIU29ibRL5UG7DZvYehgxUzbVCQhh1nX_DWovzD4SQlSAmhuvQ5MKXW-VWWQ" , visible: true },
      { id: 47, title: "A tranquil night at Barisal Sadarghat", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrDNE4MAtEXlw-izIXOpk03paF_UmElifjs4INHBy4Xw7BYKl462lALm8e4N_jnGsJfS36fWiKx01exwPmNjsV0Wtbvx4iFrnSuwu3aD20SHEQkkUeV88xR399BgVpjUVkmOwKJVPpyoqaxhTO2fdwMR8qI5_qUCtL9Cmq1OSJFqqE8toxwrGDxd-9KSGP4UiWNxnJFcLfZpMOL8k_8CxBGZAAPnCTB4CfvggARWBTtbpw" , visible: true },
      { id: 48, title: "Buriganga and Gol Talab Dhakaâ€™s Serene Waters", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrDV4JiPGaSVdPRi42ubYOYKRv5Sn2V9ubaYyXYRaYSfMYWQkPmSlnGMONDu7q10ch4USuvvM4MmxCdYJ-57MR6ijsVclN7pRVjcREsSwwyBooPFP5j-UT3rJFvAu0o_iV91S_4lnB8Aona2eYrRJBxpp4RUWh0DwTxhSkO39oEfyjRnLHkc1a2_ypm04uOzz1_63SIt66cD_zLVNGO9ccDknleM2xEpqAGHoE9FTe2SP9M" , visible: true },
      { id: 49, title: "Dhaka's Skyline, Where the Buriganga Whispers Beneath", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrBbhXJ7ZgAUe2YjRIePziO38FTgF2RoqTCLwCE4uIVfBdg-VVmLE7gIods21n9Gw4U5uUoGm8IWiT4LjMUGGh7PaDI6JnS5bZFQIf7tBOdNZ3Z7MhVHXK_mEF0EYWexaDsSAntQfilMa6qU_vLdxXYHRimAbNzRKgkAZGrtKdv3mzkWo2eJOV-4afJKdoqReqVTcxV8tUcqr4RebdmO1CkM0LEA9lwNc4VS6N9A6Yc7wQ" , visible: true },
      { id: 50, title: "Launches Anchored along the Burigangaâ€™s Banks", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrCi0RvVA1HrOHZaSb67yOYGRxk51jglDB8w1OojTIZxEmD9UPnVKSBpyAoGSLE2WORQ2LjtdWl22b60b1vNBGsm7ZTf4nkdcE5UjzbZYxktAtsib0IUXYMvbQ1rbRowxJxzgOfLS0-UNMkaW-CdIUNOmws51a1T_B4SKz7q3cuSB54vSIMeY2l0DzgIJoJBbkgeOV2pSmRboNE6YFlfnbetDtuyWmSa2Wvo2OCaZ-NSfFk" , visible: true },
      { id: 51, title: "Like Flowers in The River", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrDus3Wa8G3dMPNPU4EOkM6R_LrFhfUk6ZtHPTowFD1bGomdCqW-8VZDG_cjZMqETK7apnyjpn6JaN_TREK9Z9rlufl9yU8TZJvba53q3kCHomAZHAb2chD4ZxqkPuo-mVCPBaShfMR8FIG9k6SQu2xOl-Tby81_mPIGgoQD2UcgSFWzLyGKyLpfycKE7G7s1fBFxoc6gq-ri_CS0-5PTm0Hxt3dp2GutEmgN6FlIsz4dKE" , visible: true },
      { id: 52, title: "Valley of Colorland", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrDo_Fz5XDQ6xl-crIK9Q7qAMdoCZ-j7Dw0O1daAoW9fg2TdilaSW66n71W915DlKOg8J6tBWg-P-Uvu0DhNKXWPoil0rezpVGJTbHNh3An-jJ4lLz3wd20-3SaqsMNO4vCiAhWCQTbl20s3uP0DwaAqJDiPkpwMkZ9z0oq7kK_GsN2POal33i40z6oMdQKOl-AV0QHbbJkdU3xkKOssdc4LZbEbkSCvjoZumHAuyVbKxCo" , visible: true },
      { id: 53, title: "Tomatoes in the Winter Fog", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrBvBJaFtd4znHrbVaEqhLU21Yt4U-9L4hWzF2vI482M45IPxyn1hS8eURq6XL81x45ZDgqWgAD_-snZchO8Uk2bWGtLirYM4ey8MMk34E285Gipm7IXUZP_s2b4au7uV0aRdlhNp89QCeP7SU6sVj8KEMKgApgyGi3Tlj0sp4GqjOVsUgbRS2nvLgWAp5Xkv4P3tYhDhIqKwZJ6hksJogIiCaAbMthzf-cV4o7izrlB8-4" , visible: true },
      { id: 54, title: "Gulia Khal: Where Sea Meets Shore", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrB0773c3k7U-bzPQ75bwjFwKGXjyQVal5sT6cG3VlVT0do4zoPGvRj2V7a3M9g6neWf7Mv-xw5xTOzGQeHMlQ_tXvXBQ-UR0zo25uUCbIgFS3J8JeLf2BILWPWbtqjtNWLaa-wHz8mpq3GkEpF4ZwNR9Sas4jsZXOEE4PhmoCNGFgSFCKyZaXkDV4OaYM-lgOAOnZIXNmPCDXtf9NudVQ3S2E9a22R0WL2__VeFGcE7FO8" , visible: true },
      { id: 55, title: "Daserkandi Sewerage Project", cat: "Travel", src: "https://lh3.googleusercontent.com/aida/ALJJyrCsAVLLeOdTaQ_IxlYCd_T-NYsosp_GveJs0cHIE5aiH4KBBUK20G2Q9LrtiRC0nVO0R7kGVgGmbBxx9rnniLQbLvLVuqluuN_grO7uEtxrjeBN2LdgtV-1Z5qeXt4hq27e3CPJKX9A997MvKl2nJySKVV_Ipfljo2RS8SQGeJse6Qv9ZApM9jhTQKntStF35mcAJrfD4tfrTgZ6TnI3sTH8CCnQX7RgJN3GHv7cxzjdK4" , visible: true },
      { id: 56, title: "Winter fresh! Seasonal veggies at their best", cat: "Food", src: "https://lh3.googleusercontent.com/aida/ALJJyrDchDNiyboCaeEtjybtaZZbenRlY0vhZS8C1XW0SzdvTHxLY4AYy19msIateqU1HOD-n1Nuld-ixLw2wyAAZlQ9QwAOsfH03SWdvVsZca4rGq5oq6FR3zlF7deovGJuFhyKMDPyZJt7qjVkGbHgfZh8wANbHffohyF6ltq4KAh_r3UZWKuSg6GSFCdBi5KNvsFDHS2wjMFG13GLeqBYrDQmXe0CiFesiKdd3you7ZfoKQA" , visible: true },
      { id: 57, title: "Crowd valley after death", cat: "Reportage", src: "https://lh3.googleusercontent.com/aida/ALJJyrCelh3lUx-bEd3RkuYdAx2PMmpOTJPzteCyiDCwSBylnCxoaTBJMPFA13Xf6_o6ZfeKXZC1sVpr2mGOvK2w9dX4o-Io3EQeuHU-qspeFO5hpdcXudU3kwEey9qlAMEpb9wsMkBs5g4XVdLwsnRHunCkjMsokp58KNGnsKvJi0yUxeHAj8iv2IWU5P7czQEe9UitDTUnSvnrM0E6V8yevxr7c9wtO_bvf79rBn5yjT7cTc0" , visible: true },
      { id: 58, title: "ChalkBazar Fire / 2019", cat: "Reportage", src: "https://lh3.googleusercontent.com/aida/ALJJyrC2a1uHo4rC8StbB9BQJo2q-xS13po5OEBR2l8l7NgMWtIB4W6aN_siy_scY3HteKjLHRYCd_KclBozqA0Cl3jTvjOR4zlI3fncQqD_0o34hcU5HcU4pgowVTK9n_2BERskN25WGkwRsu6FW6l51Na3VQtZHlqmTtHEJQ4qICc05DSzhE6GZIf6HhEIm0qnzgvlLhYxzUuoUpn84euZT7X4Y-aGO9bMRGbQVdRgjEzzh5Q" , visible: true },
      { id: 59, title: "Sakrain festival", cat: "Festival", src: "https://lh3.googleusercontent.com/aida/ALJJyrDuApn85rIP3T2EveDnQwuiO5Rx47fvT_-VCEr1W673Ezd71-w2x2WgeEN7ua9wkRhOeHIRM3TCWWhSPmpqxWoJNeJCcg88nHRPs_WnnAG-kjE7zW4rwL8luG8ktplrYrjTXNVztbOuh7wqg5Opb3epM1sdVuVDk8ycK3WZGaKDmgDA1Ll1_o-sYWfnaoh8D_T5nO1Hx8H3m7TtYTfoEH7b9NztpcOAJeIWqWDHQ9wx_E4" , visible: true },
      { id: 60, title: "Holi: A Symphony of Colors and Smiles I", cat: "Festival", src: "https://lh3.googleusercontent.com/aida/ALJJyrCynhYIIsJqHhfniT0kOmFPi3yEHnp7N32gxjxkee1vzddniW356Fx0JP9j5zSPfQiXgTZ6B08J0Zm6415cJ_oU2OQvQ2GAO0uIwZGZ0m4hkY8Evr_qyr4-6g1Ys7Q3OWCD2460J5p-KY-s8D6LRIFwFaitmdDpb6W0UsIMt3tpMtoojPnLZ3DZE9tHXWZGHCup1xLzej41gVNdyLNFEsa9VG0t8io3dS6oHRQoYxJyzek" , visible: true },
      { id: 61, title: "Holi: A Symphony of Colors and Smiles II", cat: "Festival", src: "https://lh3.googleusercontent.com/aida/ALJJyrABYB0g0dOBvjc1AXJM8KzUA25sO9CrlvvM1pFONbsoukf5THG7VxePF6GbWIUUWZLfy9TUgt_9v7o_cX7y-VrHBSNzJ-y8T1uHUdqBgwdyS1ePVTBSFvC8iZ6YYFqkWH0oy5gmMDk7vANBzd54nTwYxsw9Rr6rBlqvRChR5XEoyPqwbZ0lDu6i94b5MpouZn-3rFoHJNmD5ZlO96P-mf09nJDYIKao_ta_QFpQH7vvG_4" , visible: true },
      { id: 62, title: "In seeking knowledge, I found the unknown, And in wonder, my song was born.", cat: "Aerial", src: "https://lh3.googleusercontent.com/aida/ALJJyrCUrLKxnACOTmX0wAq10LQqk6kbWSUuERM7CVxLUeYE4_ZxvRr0KXLp6dgziY4xwZeVWQe6yAuOqYLA7dZxJhxQHssQocxaxQAINHORWCjH2KTMlgBysJGk-DKaIwlcqOMoCf-4E4ltfB4RMQDNnG9Xlowps535zSjJFWjFHrxExJ29G46kW6q7IZqhqkZeyKoHtQ5BKlUjQzuWo7LwBevB7A3FKPGeeV79ko7S5cO5r0w" , visible: true },
      { id: 63, title: "Fishermen Casting a Kaleidoscope Net Harmony Between Tradition and Nature", cat: "Aerial", src: "https://lh3.googleusercontent.com/aida/ALJJyrCJNhmOGmasw5ed1i9V0YYmNJFa8lF400Lc277gnmr80oj1jR8rxW7Kioge-nw9ss6o_sxIbi7y1NCcuPGsH_-oN40H2ZsJW3mB9VDMqjMr-GScDHypjJeyL9_6U90WYVpjhNvKOMgHDMpxKpucVE9A2iR3AsJ8rDf7N3NEehBPHyMLkbBmYPn5GFSyO46oKzRVJf8977ywUJlq3LyhrDRkC75wGdRLF0pvTcr0RYoWGk0" , visible: true },
      { id: 64, title: "Valley of Colorland", cat: "Aerial", src: "https://lh3.googleusercontent.com/aida/ALJJyrAOUzb4pooaZmYnfOZzRkQIsZ9epvFeNdSNZdOJ-ScC-hrlhx4h0NwsZQj5BtaJk-ARK8lP5cckWIz-ZhfveEW9Z_WPBoyp2NMlQpzZOlNvGHHL-dVzYb2NBqt7QNg2cQJImKOxG_KQU7Eq35In_dTo3BR-WxwRCHOgGHGPQ0ijCJhKjlvRJq1bTN7DwiJyoTm1ZwqVr42gTlWZFnyFxPiHCgXv146aCeJu_fEvDNwhHc4" , visible: true },
      { id: 65, title: "A Spiritual Journey: Rakher Upobash at Shamibag Temple", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrDSq7Pyep3Y5UOw1Uzd48j5KstHB_mpxcixAp4kto_icbGWCZZkxJiqKjWaNAecUvucp1cvSr7uR2aVv0naobL44_eH2myFMwDINOHlmzfu4AM18I3ZEy9nDAjHcmO7IvisGp5sU8PsRrepMah_NMXyIaKJYcmh_qopv0qr01A4Ma0uAk4eGHoATnvMAJcCY4ryAcEnGlYY0olKFlNtFKCPu2BOCyEnBBZr1qOVt0vvB_k" , visible: true },
      { id: 66, title: "Friday Prayers: A Moment of Peace at Baitul Mokarram", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrD1tfczyXryxJ-VZzecL5bJjHVbxz6YwZv_KOghOX0SW3Eg0G0553M5Q2UpF9_HyLpAJlKcvHp5XIi6rxsGrYnJeZCNUeC5unYbPdhkDF81-oT7PfXRi1gYVOG5p76CsHo-cmwJEn-wPQLfBXTW6QwQJY3a9DqiAYFg71jMPU2TI3jZe9uMne7hGm2DFpUKn0gIu-1qK9nGg0otrMlYcl2SwOxaQIG-nGmq7XOqyQQ4cg" , visible: true },
      { id: 67, title: "In Quiet Prayer, Hearts Connect with The Divine.", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrDST1hMrmnl3jk_CmbCWxj_k8TZEtoFuF182U8yOdJlA8h7L_IvNzwDmKW2TauLNPOWojwQegp4jy5MDZPHRAjwIGm17w6U7RO6csrTrrAd4Ac0-UIntHthy_MFJyTwILOcZobWEMskgMpw7QP2UXBzJer-zR36jymLmLt2F8-TilMAbErVcx-LaL5eT7fzPZFjtDx0udRS9QYEK-ZDG_Cfk5paArdjUtI_UBl-c4c27A" , visible: true },
      { id: 68, title: "Prayers of Remembrance: All Souls' Day", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrClWcF9sR1ifBHIfUGqGZYAit-BwUN_A1v7xwRq2PGZnVMjG9NFT1VKLt4W7cggQC23wxJc4CWE07FlCQtRhQWr9FkUHAoPSgc1rmrHXzloZl-4uQ1so5mwJoOG64FaqRXlZWXsl3JXXeVAuFsH3x0ZuNJ5FqV_0vGGm2E65AEeqB_fFS3YcJdIOtvKDmDqYhMJF18H46L5tZ5UNu38f93jFumSALPDlS2eq_3yrym05g" , visible: true },
      { id: 69, title: "Dhaka Ijtema: A Sea of Colorful Tents I", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrA_XAfXROOkjLVaOLGOuDNsHDAlG8ErG_3KeamI59pMS3oM0I0H4-OSPu8oLxmfQ15U7VrPSQybXbSGyz33oW35zFS68zF1M8qdScVNu5nnyX_lmuniLzva_OTCEKrNGI_uX_Ga98_1jTtaeQ8ulxOgtdJ46dDJIaAOHK431Q4gFdoDUXO5ydb32aH9wU-x_XJoV7fnh4HZhhPDVbZ4vy2HGOs-i71p1vU69eT_pHb8JA" , visible: true },
      { id: 70, title: "A Sacred Eid Prayer at the Rooted Banyan", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrA02-GWjJp8wVOD2nNWPsYMPnMhkPR8EnVWAxIaXWWUCT0ip7oDkMUDbuw7DXDhI3oLnP0ckJWcWVfGrq1MsXis_mT_M5wgQc3yIjSVVeiiFlS0Ht8BWhgSkxUvg00R7dUNPx1IN4Hx_kahLRlqCMg59n4nVeXanPzCrFCBEnMgq7uC7hlc69cetNNtDV5NlLsOtZJAGT_hFjmUGrdb_R9GR2qJC7mXjI0tewLJxf07bA" , visible: true },
      { id: 71, title: "Vimukti Bibeshan Bhabna Kendra Temple, Cox's Bazar", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrCIOTREH8uofAcLxvoMsLe1tvF0Sbl1VQpa0MF1wSHC73yr9uV3pd-zPLFZ6moJ6sBHRgNmIzF12Br5ok_K9n-3LajufXpgiQaVmtSFSQ-nZglYZWjNi5hSUFVzSlrcFMMQLyy5i9wpfaB71VTFIMvBYzSU1REY_dIDgY9RGfKhMHYJoHaUGAy91bDE9jaAxqTtq9C9bjctJhDINUQ9RRqyRg7kdDEOGwkV5nlzi4ggubk" , visible: true },
      { id: 72, title: "Dhaka Ijtema: A Sea of Colorful Tents II", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrDP8upt7qBbP-V3JGDtgatLXm5jPn-OxaUuCac0uuEoypuFDL-U5x8NgB2L0oOwXybP_ZH85nMKK2nIaM_dG9VtMvjqeEs_LwPPr8PDEkl3Oq-90Yfqw64G7mfabrlNCa1qQP_OFcT87hP-Tpd9S9UZq2ArILnFbJxViJnCULHxfOpD1s_Y7IckHLBvOTa4SQeBkhGIybq70r2hzYAF6Jo8SJnEn4kyDxVGgCYchLECe2k" , visible: true },
      { id: 73, title: "Dhaka Ijtema: A Sea of Colorful Tents III", cat: "Religion", src: "https://lh3.googleusercontent.com/aida/ALJJyrCqMBhcTjnDHgdKCVq7wuOhB-P_ujRbXtildHg9M5cLtnmVva1A9JYdkcBskhZkQX8KwqrqqhsPHwhvbgYEgfGHdMQidu7-Ghad8Vv6jvuN77rs_OW-apcxeQzKxKhGyWDcAyMSozGIPT3b77EOcJWrVvofEQwN4QAkoO-NjM7yH3BO6IkZurj92d3eunYI9DhWUKRA9BztTtdeFAzLFOX8QGBnCEQLFa0qFMchx0COLHQ" , visible: true }
  ];

  const DEFAULT_STATE = {
    hero: {
      eyebrow: 'Dhaka, Bangladesh · Est. 2012',
      title: 'Pinu Rahman',
      intro: '“A picture is worth a thousand words.” When emotions run deeper than words can express, shutters and lenses take over—discovering the extraordinary hidden within the ordinary.',
      photo: 'https://lh3.googleusercontent.com/aida/ALJJyrCYFrkjCW7LXjMFY_YGp8puUs4lj_csIF1OdCt9BbhaX4G53PHXwXKnmQO9haMDjiBnkIcYbs9JXXAtLsgVQ0TficuiyRcO0G0dfI62UXUFSa15jvGBo0PB-hscesrmcHhWjvFfwKZ94bb7Ed-pD9SD8ugq-u4yKozY3zvIR-NhiZIIezQR-KPtSTx4d3XANQHDHEPAM-hhA4pk38ep7jNTHbYBc8Pw3WeLgN0FQUjJWpIBrBuXeUu7tA',
      cta: 'Explore the Gallery',
      showFeatured: true,
      showAbout: true,
      showRecognition: true,
      showMedia: true
    },
    gallery: DEFAULT_GALLERY,
    about: {
      headline: '“A picture is worth a thousand words”',
      deck: 'But what happens when there are thousands of stories waiting to be told? When emotions run deeper than words can express, the camera becomes the voice.',
      quote: '“The discipline of corporate life sharpened my focus, while photography allowed me to explore and express the beauty that often hides within ordinary urban passages and rural simplicity.”',
      body: 'I am a self-taught amateur photographer based in Dhaka, Bangladesh. I grew up in Pirojpur, a small town in the Barisal division. I still like to introduce myself as an amateur, because photography for me is a continuous journey of learning and practice. My primary interests lie in lifestyle and travel photography, where I try to capture the quiet stories hidden within everyday life.\n\nAcademically, I completed my graduate and postgraduate degrees in Botany from the University of Dhaka, and later obtained an MBA from the University of Khulna. My journey in photography began around a decade ago, in 2012, when I first picked up a camera with a sense of purpose. What started as curiosity gradually transformed into a deep passion.\n\nProfessionally, I serve as an Assistant General Manager at Rupali Bank PLC, a state-owned commercial bank in Bangladesh. Although my profession and passion belong to two different worlds, I have learned to exist comfortably in both.\n\nFor me, photography is about discovering the extraordinary within the ordinary—finding meaning, emotion, and stories in moments that might otherwise go unnoticed.',
      origin: 'Grew up in Pirojpur (Barisal division); based in Dhaka, Bangladesh',
      education: 'BSc & MSc in Botany, University of Dhaka · MBA, University of Khulna',
      profession: 'Assistant General Manager, Rupali Bank PLC',
      memberships: 'Life Member, Bangladesh Photographic Society & Khulna Photographic Society'
    },
    awards: [
      { year: '2025', title: 'Winner (3rd Prize), International Photography Awards (IPA) 2025', country: 'USA', notable: true },
      { year: '2025', title: 'Top 10 Finalist, Smithsonian Magazine 22nd Annual Photo Contest 2024', country: 'USA', notable: true },
      { year: '2025', title: 'Gold Medal Winner, World Photography Olympiad 2025', country: 'Russia', notable: true },
      { year: '2023', title: 'Amateur Photographer of the Year, 16th International Color Awards 2023', country: 'USA', notable: true },
      { year: '2022', title: 'Finalist, Siena International Drone Photo Awards 2022', country: 'Italy', notable: true },
      { year: '2021', title: 'Curator Choice Award, Prix de la Photographie (PX3) 2021', country: 'France', notable: true },
      { year: '2019', title: 'Best of Nation Award, World Photographic Cup 2019', country: 'Norway', notable: true }
    ],
    media: [
      { type: 'Publication', outlet: 'The Times (UK)', title: 'International Print Feature', visible: true },
      { type: 'Print', outlet: 'The Business Standard', title: 'Lost Childhood Wins Paris Prix de la Photographie (PX3)', visible: true },
      { type: 'Print', outlet: 'The Daily Star', title: 'Bangladeshi Photographer Wins Global Accolade', visible: true },
      { type: 'Electronic', outlet: 'Maasranga Television', title: 'Pinu Rahman | Interview | Ranga Shokal', visible: true },
      { type: 'Electronic', outlet: 'Somoy Television', title: 'কিওক্সিয়া এক্সিলেন্স অ্যাওয়ার্ডে জয়ী হলেন পিনু', visible: true }
    ],
    site: {
      address: 'Flat # 8/A (Dokhinayon), House #9 (Mrittika), Garden Street, Ring Road, Shamoli, Dhaka 1207, Bangladesh.',
      phone: '+880 1307 458271',
      email: 'pinurahman@gmail.com',
      facebook: 'https://www.facebook.com/pinu.rahman',
      instagram: 'https://www.instagram.com/pinu_rahman_71/',
      twitter: 'https://twitter.com/PinuRahman71',
      onex: 'https://1x.com/pinu71',
      seo: 'Portfolio and editorial monograph of Pinu Rahman, a Bangladeshi documentary and lifestyle photographer based in Dhaka.'
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeState(parsed) {
    if (!parsed || typeof parsed !== 'object') return clone(DEFAULT_STATE);
    return {
      hero: Object.assign(clone(DEFAULT_STATE.hero), parsed.hero || {}),
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length ? parsed.gallery : clone(DEFAULT_STATE.gallery),
      about: Object.assign(clone(DEFAULT_STATE.about), parsed.about || {}),
      awards: Array.isArray(parsed.awards) ? parsed.awards : clone(DEFAULT_STATE.awards),
      media: Array.isArray(parsed.media) ? parsed.media : clone(DEFAULT_STATE.media),
      site: Object.assign(clone(DEFAULT_STATE.site), parsed.site || {})
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return mergeState(JSON.parse(raw));
      }
    } catch (e) {}
    return clone(DEFAULT_STATE);
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetState() {
    const fresh = clone(DEFAULT_STATE);
    saveState(fresh);
    return fresh;
  }

  function getRemoteConfig() {
    const cfg = window.PINU_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.anonKey) return null;
    return {
      url: cfg.url.replace(/\/+$/, ''),
      anonKey: cfg.anonKey,
      table: cfg.table || 'portfolio_state',
      rowId: cfg.rowId || 'main'
    };
  }

  function isRemoteEnabled() {
    return Boolean(getRemoteConfig());
  }

  async function syncFromRemote() {
    const cfg = getRemoteConfig();
    if (!cfg) return null;
    try {
      const endpoint = cfg.url + '/rest/v1/' + encodeURIComponent(cfg.table) +
        '?id=eq.' + encodeURIComponent(cfg.rowId) + '&select=data';
      const res = await fetch(endpoint, {
        headers: {
          apikey: cfg.anonKey,
          Authorization: 'Bearer ' + cfg.anonKey
        }
      });
      if (!res.ok) return null;
      const rows = await res.json();
      if (Array.isArray(rows) && rows[0] && rows[0].data) {
        const merged = mergeState(rows[0].data);
        saveState(merged);
        window.dispatchEvent(new CustomEvent('pinu:state-updated', { detail: merged }));
        return merged;
      }
    } catch (e) {}
    return null;
  }

  async function pushToRemote(state, authToken) {
    const cfg = getRemoteConfig();
    if (!cfg) return { ok: false, reason: 'not_configured' };
    try {
      const endpoint = cfg.url + '/rest/v1/' + encodeURIComponent(cfg.table) + '?on_conflict=id';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: cfg.anonKey,
          Authorization: 'Bearer ' + (authToken || cfg.anonKey),
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({
          id: cfg.rowId,
          data: state,
          updated_at: new Date().toISOString()
        })
      });
      return { ok: res.ok, status: res.status };
    } catch (e) {
      return { ok: false, error: e };
    }
  }

  window.PinuStore = {
    STORAGE_KEY: STORAGE_KEY,
    CATEGORIES: CATEGORIES,
    DEFAULT_STATE: DEFAULT_STATE,
    loadState: loadState,
    saveState: saveState,
    resetState: resetState,
    isRemoteEnabled: isRemoteEnabled,
    syncFromRemote: syncFromRemote,
    pushToRemote: pushToRemote
  };
})();